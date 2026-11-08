import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import { LINKS } from "../links";

// Matches "Village Up San Diego — Contact Pages" in Figma.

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

const MailIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const PinIcon = () => (
  <svg {...svgProps}>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner hero__inner--contact">
          <div>
            <p className="eyebrow">Contact us</p>
            <h1>Bridge the Success Gap</h1>
            <p className="hero__blurb">
              Be part of the movement to end systemic disparities across San Diego
              entrepreneurship. Our community is actively working to create equitable
              opportunities and support diverse founders on their path to success.
            </p>
            <p className="hero__blurb">
              Want to get involved or share your insights? Fill out our contact form, and a team
              member will connect with you soon.
            </p>
            <p className="hero__blurb">Together, we can make a lasting impact!</p>
            <div className="hero__actions">
              <ButtonLink to={LINKS.linktree}>Become a supporter</ButtonLink>
              <Link className="text-link" to="/our-supporters">
                See our supporters →
              </Link>
            </div>
          </div>

          <ul className="contact-cards">
            <li className="contact-card">
              <span className="contact-card__icon">
                <MailIcon />
              </span>
              <p>
                <strong>Email:</strong> <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </p>
            </li>
            <li className="contact-card">
              <span className="contact-card__icon">
                <PinIcon />
              </span>
              <p>
                <strong>Address:</strong> 404 Euclid Ave #329, San Diego, CA 92114
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="placeholder placeholder--dark contact__photo">
            <span>[Supporter photo]</span>
          </div>
        </div>
      </section>
    </>
  );
}