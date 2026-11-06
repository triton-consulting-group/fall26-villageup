import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Where newsletter sign-ups are kept. The file store is for local development
// only; swap in a database or an email platform (Mailchimp, etc.) before launch
// by implementing this interface.
export interface SubscriberStore {
  /** Saves the email. Returns false if it was already subscribed. */
  add(email: string): Promise<boolean>;
  list(): Promise<string[]>;
}

export function createMemoryStore(): SubscriberStore {
  const emails = new Set<string>();
  return {
    async add(email) {
      if (emails.has(email)) return false;
      emails.add(email);
      return true;
    },
    async list() {
      return [...emails];
    },
  };
}

export function createFileStore(filePath: string): SubscriberStore {
  async function read(): Promise<string[]> {
    try {
      return JSON.parse(await readFile(filePath, "utf8")) as string[];
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw err;
    }
  }

  // Serialize writes so two sign-ups at once can't overwrite each other.
  let queue: Promise<unknown> = Promise.resolve();

  return {
    add(email) {
      const result = queue.then(async () => {
        const emails = await read();
        if (emails.includes(email)) return false;
        emails.push(email);
        await mkdir(path.dirname(filePath), { recursive: true });
        await writeFile(filePath, JSON.stringify(emails, null, 2));
        return true;
      });
      queue = result.catch(() => undefined);
      return result;
    },
    list: read,
  };
}
