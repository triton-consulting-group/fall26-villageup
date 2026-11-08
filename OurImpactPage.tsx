import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import CallToAction from "../components/CallToAction";
import Hero from "../components/Hero";
import ProgramGrid from "../components/ProgramGrid";
import SectionHeader from "../components/SectionHeader";
import StatCards from "../components/StatCards";
import { LINKS } from "../links";

// Matches "Village Up San Diego -- Our Impact" in Figma.
export default function OurImpactPage() {
  return (
    <>
      <Hero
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
      <StatCards variant="standalone" />

      <section className="section section--white">
        <div className="container">
          <SectionHeader
            eyebrow="Our programs"
            title="Testimonials"
            link={{ to: "/what-we-do", label: "All programs" }}
          />
          <ProgramGrid columns={1} only={["real-talk", "community-mixers", "founder-wellness"]} />
        </div>
      </section>

      <CallToAction layout="stacked" cards={["circle", "donate", "volunteer"]} />
    </>
  );
}
