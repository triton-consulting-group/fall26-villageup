import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Hero from "../components/Hero";
import { LINKS } from "../links";

// Matches "Village Up San Diego — Take Action" in Figma.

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

const HeartIcon = () => (
  <svg {...svgProps}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);
const UsersIcon = () => (
  <svg {...svgProps}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
  </svg>
);
const StarIcon = () => (
  <svg {...svgProps}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
);

// TODO: replace with the real programs + blurbs once copy is final.
const VOLUNTEER_PROGRAMS = [
  { title: "Program 1", Icon: HeartIcon },
  { title: "Program 2", Icon: UsersIcon },
  { title: "Program 3", Icon: StarIcon },
];

export default function TakeActionPage() {
  return (
    <>
      <Hero
        eyebrow="Take action"
        title="Amplify Our Impact"
        blurb="Together, we can drive more diversity and inclusion in the San Diego tech ecosystem by helping minority entrepreneurs and talent tap into the industry and access their resources to implement their ideas and grow."
        photoLabel="[Supporter photo]"
        actions={
          <>
            <ButtonLink to={LINKS.linktree}>Become a supporter</ButtonLink>
            <Link className="text-link" to="/our-supporters">
              See our supporters →
            </Link>
          </>
        }
      />

      <section className="section section--white" id="donate">
        <div className="container">
          <p className="eyebrow">Support our programs</p>
          <h2 className="take-action__heading">Donate</h2>
          <div className="donate-card">
            <p>
              Your support enables us to provide minority entrepreneurs and talent from
              underserved communities with the resources they need to unlock closed doors, get
              access to opportunities and thrive.
            </p>
            <ButtonLink to={LINKS.donate}>DONATE HERE</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--sky" id="volunteer">
        <div className="container">
          <p className="eyebrow">Their impact</p>
          <h2 className="take-action__heading">Volunteer</h2>
          <ul className="volunteer-grid">
            {VOLUNTEER_PROGRAMS.map(({ title, Icon }) => (
              <li key={title} className="volunteer-card">
                <span className="volunteer-card__icon">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>[Blurb about program &amp; how to get involved]</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}