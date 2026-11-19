import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Hero from "../components/Hero";
import InfoCards from "../components/InfoCards";
import JoinBanner from "../components/JoinBanner";
import PersonCard from "../components/PersonCard";
import SectionHeader from "../components/SectionHeader";
import { ACADEMIC_PARTNERS, ADVISORS, DIRECTORS, TEAM } from "../data/people";
import { LINKS } from "../links";

// Matches the "Who We Are" wireframe.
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
      <InfoCards
        cards={[
          { label: "Mission" },
          { label: "Vision" },
          {
            label: "Values",
            body: (
              <Link className="text-link text-link--underline" to="/what-we-do">
                See what we do →
              </Link>
            ),
          },
        ]}
      />

      <section className="section section--white">
        <div className="container">
          <SectionHeader eyebrow="Leadership" title="Board of Directors" />
          <div className="people people--5">
            {DIRECTORS.map((p, i) => <PersonCard key={i} person={p} layout="tall" />)}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeader
            eyebrow="Guidance"
            title="Board of Advisors"
            description="Investors and founders who advise Village Up on strategy, funding and the San Diego startup ecosystem."
          />
          <div className="people people--4">
            {ADVISORS.map((p, i) => <PersonCard key={i} person={p} layout="row" />)}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="team-head">
            <SectionHeader
              eyebrow="Our team"
              title="Integrative Operations"
              description="Our student team runs Village Up's events, marketing, fundraising and operations, earning course credit through our academic partners."
            />
            <ul className="chips">
              {ACADEMIC_PARTNERS.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
          <div className="people people--6">
            {TEAM.map((p, i) => <PersonCard key={i} person={p} layout="tile" />)}
            <div className="person person--tile">
              <div className="person-photo person-photo--more">[Remaining team members]</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream section--tight">
        <div className="container">
          <JoinBanner
            eyebrow="Join the team"
            title="Students: get real nonprofit experience while you earn credit"
            description="Help plan events, run campaigns and support founders in San Diego's startup community."
            button={{ to: LINKS.applyToJoin, label: "Apply to join" }}
          />
        </div>
      </section>
    </>
  );
}
