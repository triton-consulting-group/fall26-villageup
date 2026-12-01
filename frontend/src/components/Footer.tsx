import { LINKS } from "../links";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="site-footer__mark">
              <img src="/images/village-up-logo.png" alt="" aria-hidden="true" />
            </span>
            <span className="site-footer__name">VILLAGE UP</span>
            <span className="site-footer__tagline">*footer stuff*</span>
          </div>
          <ul className="site-footer__links" aria-label="Connect">
            <li className="eyebrow">Connect</li>
            <li>
              <a href={LINKS.linktree}>Linktree</a>
            </li>
            <li>
              <a href={LINKS.instagram}>Instagram</a>
            </li>
            <li>
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            </li>
          </ul>
        </div>
        <p className="site-footer__bottom">© {new Date().getFullYear()} Village Up San Diego</p>
      </div>
    </footer>
  );
}
