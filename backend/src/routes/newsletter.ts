import { Router } from "express";
import { z } from "zod";
import type { SubscriberStore } from "../store/subscribers.js";

const signupSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

export function newsletterRouter(store: SubscriberStore) {
  const router = Router();

  router.post("/", async (req, res, next) => {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }
    try {
      const added = await store.add(parsed.data.email);
      res.status(added ? 201 : 200).json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
