import ButtonLink from "./ButtonLink";
import { LINKS } from "../links";

const ALL_CARDS = {
  circle: {
    title: "Join the Village Circle",
    blurb: "blurb",
    action: { to: LINKS.villageCircle, label: "Give monthly", variant: "primary" as const },
  },
  donate: {
    title: "Make a donation",
    blurb: "blurb",
    action: { to: LINKS.donate, label: "Donate", variant: "outline-light" as const },
  },
  volunteer: {
    title: "Volunteer or partner",
    blurb: "blurb",
    action: { to: LINKS.linktree, label: "Get involved", variant: "outline-light" as const },
  },
};

type CardKey = keyof typeof ALL_CARDS;

interface Props {
  /** "stacked": heading above the cards (home). "split": heading beside them (What We Do). */
  layout: "stacked" | "split";
  cards: CardKey[];
}

export default function CallToAction({ layout, cards }: Props) {
  const heading = (
    <div>
      <p className="eyebrow">Join the village</p>
      <h2>*call to action*</h2>
      <p className="cta__info">some info</p>
    </div>
  );

  const list = (
    <ul className="cta__cards">
      {cards.map((key) => {
        const card = ALL_CARDS[key];
        return (
          <li key={key}>
            <div className="cta-card">
              <h3>{card.title}</h3>
              <p>{card.blurb}</p>
              <ButtonLink to={card.action.to} variant={card.action.variant} block>
                {card.action.label}
              </ButtonLink>
            </div>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section className={`section section--navy cta cta--${layout}`}>
      <div className="container">
        {layout === "split" ? (
          <div className="cta__layout">
            {heading}
            {list}
          </div>
        ) : (
          <>
            {heading}
            {list}
          </>
        )}
      </div>
    </section>
  );
}
