import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Hero from "../components/Hero";
import { LINKS } from "../links";

// Matches "Village Up San Diego -- Donate" in Figma.
export default function DonatePage() {
  return (
    <>
      <Hero
        eyebrow="Support our mission"
        title="Donate"
        blurb="*some blurb*"
        photoLabel="[Community photo]"
        actions={
          <>
            <ButtonLink to={LINKS.villageCircle}>Give monthly</ButtonLink>
            <Link className="text-link" to="/our-supporters">
              See our supporters →
            </Link>
          </>
        }
      />

      <section className="section section--white" id="donate">
        <div className="container">
          <p className="eyebrow">Support our programs</p>
          <h2 className="take-action__heading">One-time gift</h2>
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
    </>
  );
}
