import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "./expressApp.js";
import { createMemoryStore, type SubscriberStore } from "./store/subscribers.js";

let store: SubscriberStore;
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  store = createMemoryStore();
  app = createApp({ store });
});

describe("content endpoints", () => {
  it("returns the health check", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it.each(["/api/stats", "/api/programs", "/api/partners", "/api/gallery"])(
    "%s returns a non-empty list",
    async (url) => {
      const res = await request(app).get(url);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    },
  );

  it("returns the featured event", async () => {
    const res = await request(app).get("/api/events/featured");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("name");
  });

  it("404s unknown API routes as JSON", async () => {
    const res = await request(app).get("/api/nope");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Not found" });
  });
});

describe("POST /api/newsletter", () => {
  it("saves a new email, normalized", async () => {
    const res = await request(app)
      .post("/api/newsletter")
      .send({ email: "  Founder@Example.com " });
    expect(res.status).toBe(201);
    expect(await store.list()).toEqual(["founder@example.com"]);
  });

  it("accepts a repeat sign-up without duplicating it", async () => {
    await request(app).post("/api/newsletter").send({ email: "a@example.com" });
    const res = await request(app).post("/api/newsletter").send({ email: "a@example.com" });
    expect(res.status).toBe(200);
    expect(await store.list()).toEqual(["a@example.com"]);
  });

  it.each([{}, { email: "" }, { email: "not-an-email" }, { email: 42 }])(
    "rejects %j",
    async (body) => {
      const res = await request(app).post("/api/newsletter").send(body);
      expect(res.status).toBe(400);
      expect(await store.list()).toEqual([]);
    },
  );
});
