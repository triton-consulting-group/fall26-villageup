import Hero from "../components/Hero";
import ButtonLink from "../components/ButtonLink";
import Icon from "../components/Icon";
import SectionHeader from "../components/SectionHeader";
import Slider from "../components/Slider";
import StepsBand from "../components/StepsBand";
import SupportOptions from "../components/SupportOptions";
import { PARTNERS, SPONSORS, SUPPORTER_IMPACT } from "../data/supporters";

// Matches the "Our Supporters" wireframe.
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
            <ButtonLink to="#become-a-supporter">Become a supporter</ButtonLink>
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
        <Slider items={SPONSORS} label="Sponsors" />

        <div className="container slider-gap">
          <SectionHeader eyebrow="Partners" title="Universities, events and community organizations" />
        </div>
        <Slider items={PARTNERS} label="Partners" duration={46} />
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHeader eyebrow="Their impact" title="What our supporters made possible" />
          <div className="impact-cards">
            {SUPPORTER_IMPACT.map((s, i) => (
              <article className="impact-card" key={i}>
                <Icon name={s.icon} />
                <h3>{s.name}</h3>
                <p>{s.impact}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SupportOptions />
      <StepsBand
        steps={[
          { title: "[Step 1]", description: "[Step description]" },
          { title: "[Step 2]", description: "[Step description]" },
          { title: "[Step 3]", description: "[Step description]" },
        ]}
      />
    </>
  );
}
