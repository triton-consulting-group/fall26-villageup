import path from "node:path";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";
import { createFileStore } from "./store/subscribers.js";

const port = Number(process.env.PORT ?? 4000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

const here = path.dirname(fileURLToPath(import.meta.url));
const store = createFileStore(path.resolve(here, "../data/subscribers.json"));

createApp({ store, clientOrigin }).listen(port, () => {
  console.log(`VillageUp API running on http://localhost:${port}`);
});
