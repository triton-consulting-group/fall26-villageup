import { Router } from "express";
import { featuredEvent, gallery, partners, programs, stats } from "../data/content.js";

export const contentRouter = Router();

contentRouter.get("/stats", (_req, res) => {
  res.json(stats);
});

contentRouter.get("/programs", (_req, res) => {
  res.json(programs);
});

contentRouter.get("/events/featured", (_req, res) => {
  res.json(featuredEvent);
});

contentRouter.get("/partners", (_req, res) => {
  res.json(partners);
});

contentRouter.get("/gallery", (_req, res) => {
  res.json(gallery);
});
