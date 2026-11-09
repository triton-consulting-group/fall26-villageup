import ButtonLink from "../components/ButtonLink";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import { LINKS } from "../links";

// Matches the "Our Supporters" wireframe.

// TODO: replace with the real links.
const SPONSOR_URL = "#";
const PARTNER_URL = "#";

// Logos for the two sliding bars. Add entries like { name: "Company", logo: "/logos/company.png" }.
type Logo = { name: string; logo?: string };
const SPONSORS: Logo[] = Array.from({ length: 8 }, () => ({ name: "" }));
const PARTNERS: Logo[] = Array.from({ length: 8 }, () => ({ name: "" }));

const SUPPORTER_IMPACT = [
  { name: "[Supporter name]", impact: "[How this supporter has impacted Village Up]" },
  { name: "[Supporter name]", impact: "[How this supporter has impacted Village Up]" },
  { name: "[Supporter name]", impact: "[How this supporter has impacted Village Up]" },
];

const OPTIONS = [
  {
    title: "Sponsor our programs",
    intro: "[What sponsoring includes]",
    benefits: ["[Benefit]", "[Benefit]", "[Benefit]", "[Benefit]"],
    note: "[Sponsorship levels and amounts]",
    button: "Become a sponsor",
    href: SPONSOR_URL,
    buttonClass: "button button--primary button--block",
  },
  {
    title: "Partner with us",
    intro: "[What partnering includes]",
    benefits: ["[Benefit]", "[Benefit]", "[Benefit]", "[Benefit]"],
    note: "",
    button: "Partner with us",
    href: PARTNER_URL,
    buttonClass: "button button--outline-light button--block",
  },
];

const STEPS = [
  { title: "[Step 1]", text: "[Step description]" },
  { title: "[Step 2]", text: "[Step description]" },
  { title: "[Step 3]", text: "[Step description]" },
];

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  </svg>
);

// Sliding bar using the same .marquee styles as the homepage partners strip.
// The list is drawn twice so the loop has no gap.
function LogoMarquee({ items, label }: { items: Logo[]; label: string }) {
  return (
    <div className="marquee" role="region" aria-label={label}>
      <ul className="marquee__track">
        {[...items, ...items].map((item, i) => (
          <li className="partner-tile" key={i} aria-hidden={i >= items.length}>
            {item.logo ? <img src={item.logo} alt={item.name} /> : item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function OurSupportersPage() {
  return (
    <>
      <Hero
        eyebrow="Our supporters"
        title="Powered by a village"
        blurb="[Short blurb about our sponsors and partners]"
        photoLabel="[Supporter photo]"
        actions={
          <>
            <ButtonLink to={LINKS.linktree}>Become a supporter</ButtonLink>
            <a className="text-link" href="#supporters">
              See our supporters →
            </a>
          </>
        }
      />

      <section className="section section--cream" id="supporters">
        <div className="container">
          <SectionHeader eyebrow="Sponsors" title="Funding and in-kind support" />
        </div>
        <LogoMarquee items={SPONSORS} label="Sponsors" />
        <div className="container">
          <SectionHeader eyebrow="Partners" title="Universities, events and community organizations" />
        </div>
        <LogoMarquee items={PARTNERS} label="Partners" />
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHeader eyebrow="Their impact" title="What our supporters made possible" />
          <ul className="program-grid program-grid--4">
            {SUPPORTER_IMPACT.map((s, i) => (
              <li key={i}>
                <article className="program-card program-card--white">
                  <span className="program-card__icon">
                    <HeartIcon />
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.impact}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--navy cta cta--stacked">
        <div className="container">
          <p className="eyebrow">Join the village</p>
          <h2>Become a sponsor or partner</h2>
          <p className="cta__info">[Short blurb]</p>
          <ul className="cta__cards">
            {OPTIONS.map((o) => (
              <li className="cta-card cta-card--list" key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.intro}</p>
                <ul>
                  {o.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {o.note && <p className="cta-card__note">{o.note}</p>}
                <a className={o.buttonClass} href={o.href}>
                  {o.button}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sky section--tight">
        <div className="container">
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={i}>
                <span className="steps__num">{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
