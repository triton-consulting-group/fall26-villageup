import type { ReactNode } from "react";

interface Card {
  label: string;
  body?: ReactNode;
}

// Reuses the stat-cards look (overlapping the hero's reserved bottom space).
export default function InfoCards({ cards }: { cards: Card[] }) {
  return (
    <section className="stat-cards" aria-label="Mission, vision and values">
      <div className="container">
        <ul className="stat-cards__grid">
          {cards.map((card) => (
            <li className="stat-card" key={card.label}>
              <p className="stat-card__label">{card.label}</p>
              <p className="stat-card__detail">{card.body ?? "*placeholder*"}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
