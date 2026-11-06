import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { contentRouter } from "./routes/content.js";
import { newsletterRouter } from "./routes/newsletter.js";
import type { SubscriberStore } from "./store/subscribers.js";

interface AppOptions {
  store: SubscriberStore;
  clientOrigin?: string;
}

export function createApp({ store, clientOrigin }: AppOptions) {
  const app = express();

  app.use(cors(clientOrigin ? { origin: clientOrigin } : undefined));
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.use("/api", contentRouter);
  app.use("/api/newsletter", newsletterRouter(store));

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  };
  app.use(onError);

  return app;
}
