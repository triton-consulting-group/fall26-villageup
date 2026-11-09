import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import { LINKS } from "../links";

// Matches the "Who We Are" wireframe.

// TODO: replace with the real application link.
const APPLY_URL = "#";

// Placeholder people. Fill in name, role, photo (image path) and linkedin.
type Person = { name: string; role: string; photo?: string; linkedin: string };
const placeholders = (count: number): Person[] =>
  Array.from({ length: count }, () => ({ name: "[Name]", role: "[Role]", linkedin: "#" }));

const DIRECTORS = placeholders(5);
const ADVISORS = placeholders(4);
const TEAM = placeholders(5);
const ACADEMIC_PARTNERS = ["San Diego State University", "Southwestern College", "University of San Diego"];

function Photo({ person }: { person: Person }) {
  if (person.photo) {
    return <img className="person-card__photo placeholder" src={person.photo} alt={person.name} />;
  }
  return <div className="person-card__photo placeholder">[Photo]</div>;
}

function LinkedIn({ person }: { person: Person }) {
  return (
    <a className="text-link" href={person.linkedin} target="_blank" rel="noreferrer">
      LinkedIn →
    </a>
  );
}

export default function WhoWeArePage() {
  return (
    <>
      <Hero
        withStats
        eyebrow="Who we are"
        title="The people behind the village"
        blurb="Village Up is led by a board of directors, guided by investors and founders who know San Diego's startup scene, and run day to day by a team of student leaders."
        photoLabel="[Team photo]"
        actions={<ButtonLink to={LINKS.linktree}>Take Action</ButtonLink>}
      />

      {/* Mission / Vision / Values, overlapping the hero like the homepage stat cards */}
      <section className="stat-cards">
        <div className="container">
          <ul className="stat-cards__grid">
            <li className="stat-card">
              <p className="eyebrow">Mission</p>
              <p className="stat-card__detail">[Mission statement]</p>
            </li>
            <li className="stat-card">
              <p className="eyebrow">Vision</p>
              <p className="stat-card__detail">[Vision statement]</p>
            </li>
            <li className="stat-card">
              <p className="eyebrow">Values</p>
              <p className="stat-card__label">
                <Link to="/what-we-do">See what we do →</Link>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHeader eyebrow="Leadership" title="Board of Directors" />
          <ul className="people-grid">
            {DIRECTORS.map((person, i) => (
              <li className="person-card" key={i}>
                <Photo person={person} />
                <LinkedIn person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeader eyebrow="Guidance" title="Board of Advisors" />
          <p className="section-intro">
            Investors and founders who advise Village Up on strategy, funding and the San Diego startup ecosystem.
          </p>
          <ul className="people-grid">
            {ADVISORS.map((person, i) => (
              <li className="person-card person-card--row" key={i}>
                <Photo person={person} />
                <LinkedIn person={person} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Our team</p>
              <h2>Integrative Operations</h2>
            </div>
            <ul className="chip-list">
              {ACADEMIC_PARTNERS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <p className="section-intro">
            Our student team runs Village Up's events, marketing, fundraising and operations, earning course credit
            through our academic partners.
          </p>
          <ul className="people-grid">
            {TEAM.map((person, i) => (
              <li className="person-card person-card--plain" key={i}>
                <Photo person={person} />
                <span className="person-card__name">{person.name}</span>
                <span className="person-card__role">{person.role}</span>
              </li>
            ))}
            <li className="person-card person-card--plain">
              <div className="person-card__photo placeholder placeholder--dashed">[Remaining team members]</div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container band">
          <div>
            <p className="eyebrow">Join the team</p>
            <h2>Students: get real nonprofit experience while you earn credit</h2>
            <p>Help plan events, run campaigns and support founders in San Diego's startup community.</p>
          </div>
          <a className="button button--navy" href={APPLY_URL}>
            Apply to join
          </a>
        </div>
      </section>
    </>
  );
}
