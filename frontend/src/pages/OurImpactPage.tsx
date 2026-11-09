import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import CallToAction from "../components/CallToAction";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import StatCards from "../components/StatCards";
import { LINKS } from "../links";

// Matches "Village Up San Diego -- Our Impact" in Figma.

const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ChatIcon = () => (
  <svg {...svgProps}>
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
  </svg>
);
const PeopleIcon = () => (
  <svg {...svgProps}>
    <circle cx="8" cy="9" r="2.5" />
    <circle cx="16" cy="10" r="2" />
  </svg>
);
const HeartIcon = () => (
  <svg {...svgProps}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  </svg>
);

const TESTIMONIALS = [
  {
    title: "Real Talk",
    text: "Honest conversations between diverse founders, industry leaders and community members on systemic barriers, mental wellness and access to resources.",
    icon: <ChatIcon />,
  },
  {
    title: "Community mixers",
    text: "Networking nights that bring established and aspiring founders, talent and students together to build relationships that last.",
    icon: <PeopleIcon />,
  },
  {
    title: "Founder Wellness",
    text: "Workshops and a founder cohort focused on the mental health side of building a company.",
    icon: <HeartIcon />,
  },
];

export default function OurImpactPage() {
  return (
    <>
      <Hero
        withStats
        eyebrow="Our mission"
        title="Our Impact"
        blurb="*some blurb*"
        photoLabel="[Community photo]"
        actions={
          <>
            <ButtonLink to={LINKS.linktree}>Take Action</ButtonLink>
            <Link className="text-link" to="/what-we-do">
              Learn more →
            </Link>
          </>
        }
      />
      <StatCards />

      <section className="section section--white">
        <div className="container">
          <SectionHeader
            eyebrow="Our programs"
            title="Testimonials"
            link={{ to: "/what-we-do", label: "All programs" }}
          />
          <ul className="program-grid">
            {TESTIMONIALS.map((t) => (
              <li key={t.title}>
                <article className="program-card">
                  <span className="program-card__icon">{t.icon}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <Link className="text-link" to="/what-we-do">
                    Learn more →
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction layout="stacked" cards={["circle", "donate", "volunteer"]} />
    </>
  );
}
