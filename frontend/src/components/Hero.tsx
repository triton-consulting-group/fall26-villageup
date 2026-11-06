import type { ReactNode } from "react";
import Placeholder from "./Placeholder";

interface Props {
  eyebrow: string;
  title: string;
  blurb: string;
  photoLabel: string;
  /** Buttons and links under the blurb. */
  actions?: ReactNode;
  /** Leaves room at the bottom for stat cards that overlap the hero. */
  withStats?: boolean;
}

export default function Hero({ eyebrow, title, blurb, photoLabel, actions, withStats }: Props) {
  return (
    <section className={`hero${withStats ? " hero--with-stats" : ""}`}>
      <div className="container hero__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero__blurb">{blurb}</p>
          {actions && <div className="hero__actions">{actions}</div>}
        </div>
        <Placeholder label={photoLabel} dark className="hero__photo" />
      </div>
    </section>
  );
}
