import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import CallToAction from "../components/CallToAction";
import FeaturedEvent from "../components/FeaturedEvent";
import Hero from "../components/Hero";
import NewsletterSignup from "../components/NewsletterSignup";
import PartnersStrip from "../components/PartnersStrip";
import ProgramGrid from "../components/ProgramGrid";
import SectionHeader from "../components/SectionHeader";
import StatCards from "../components/StatCards";
import TalentLaunchpad from "../components/TalentLaunchpad";
import { LINKS } from "../links";

// Matches "Village Up San Diego homepage v3" in Figma.
export default function HomePage() {
  return (
    <>
      <Hero
        withStats
        eyebrow="Our mission"
        title="*mission statement*"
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
            title="Ways to participate"
            link={{ to: "/what-we-do", label: "All programs" }}
          />
          <ProgramGrid columns={4} />
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <FeaturedEvent />
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <TalentLaunchpad />
        </div>
      </section>

      <CallToAction layout="stacked" cards={["circle", "donate", "volunteer"]} />
      <NewsletterSignup />
      <PartnersStrip />
    </>
  );
}
