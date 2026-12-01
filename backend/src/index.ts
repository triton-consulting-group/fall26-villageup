import path from "node:path";
import { fileURLToPath } from "node:url";
import { createApp } from "./expressApp.js";
import { createFileStore, createMemoryStore } from "./store/subscribers.js";

const port = Number(process.env.PORT ?? 4000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

// Vercel's filesystem is read-only outside /tmp, so signups there use an
// in-memory store and are not persisted. Swap in a real database before launch.
const here = path.dirname(fileURLToPath(import.meta.url));
const store = process.env.VERCEL
  ? createMemoryStore()
  : createFileStore(path.resolve(here, "../data/subscribers.json"));

const app = createApp({ store, clientOrigin });

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`VillageUp API running on http://localhost:${port}`);
  });
}

export default app;
