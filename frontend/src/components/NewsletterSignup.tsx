import { useState, type FormEvent } from "react";
import { api } from "../api";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus({ kind: "sending" });
    try {
      await api.subscribe(email);
      setStatus({ kind: "done" });
      setEmail("");
    } catch (err) {
      setStatus({ kind: "error", message: (err as Error).message });
    }
  }

  return (
    <section className="section section--sky section--tight">
      <div className="container newsletter">
        <h2>Never miss a mixer. Get event invites in your inbox.</h2>
        <form className="newsletter__form" onSubmit={onSubmit}>
          <label htmlFor="newsletter-email" className="visually-hidden">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="button button--navy" type="submit" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Subscribing…" : "Subscribe"}
          </button>
          <p className="newsletter__status" role="status">
            {status.kind === "done" && "You're on the list. See you at the next mixer!"}
            {status.kind === "error" && status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
