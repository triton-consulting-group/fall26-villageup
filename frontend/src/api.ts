import { useEffect, useState } from "react";
import type { FeaturedEvent, GalleryPhoto, Partner, Program, Stat } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "";

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { signal });
  if (!res.ok) throw new Error(`Request to ${path} failed (${res.status})`);
  return (await res.json()) as T;
}

export const api = {
  stats: (signal?: AbortSignal) => getJson<Stat[]>("/api/stats", signal),
  programs: (signal?: AbortSignal) => getJson<Program[]>("/api/programs", signal),
  featuredEvent: (signal?: AbortSignal) => getJson<FeaturedEvent>("/api/events/featured", signal),
  partners: (signal?: AbortSignal) => getJson<Partner[]>("/api/partners", signal),
  gallery: (signal?: AbortSignal) => getJson<GalleryPhoto[]>("/api/gallery", signal),

  async subscribe(email: string): Promise<void> {
    const res = await fetch(`${BASE}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      throw new Error(body?.error ?? "Something went wrong. Please try again.");
    }
  },
};

/** Loads data from the API once on mount. `data` stays null while loading or on error. */
export function useApi<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal)
      .then(setData)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(err as Error);
      });
    return () => controller.abort();
    // `load` is one of the stable `api` functions above, so this runs once.
  }, []);

  return { data, error };
}
