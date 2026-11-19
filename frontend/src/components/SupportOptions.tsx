import ButtonLink from "./ButtonLink";
import { LINKS } from "../links";

const OPTIONS = [
  { title: "Sponsor an event", description: "[How sponsorship works]", action: { to: LINKS.linktree, label: "Become a sponsor" } },
  { title: "Partner with us", description: "[How partnership works]", action: { to: LINKS.linktree, label: "Become a partner" } },
  { title: "Give monthly", description: "[Village Circle blurb]", action: { to: LINKS.villageCircle, label: "Join the Village Circle" } },
];

export default function SupportOptions() {
  return (
    <section className="section section--sky" id="become-a-supporter">
      <div className="container">
        <p className="eyebrow">Get involved</p>
        <h2 className="take-action__heading">Become a supporter</h2>
        <ul className="volunteer-grid">
          {OPTIONS.map((option) => (
            <li className="volunteer-card" key={option.title}>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <ButtonLink to={option.action.to}>{option.action.label}</ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
