import { NavLink } from "react-router-dom";
import ButtonLink from "./ButtonLink";
import Logo from "./Logo";

export const NAV_LINKS = [
  { to: "/who-we-are", label: "Who We Are" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/impact", label: "Impact" },
  { to: "/our-supporters", label: "Our Supporters" },
  { to: "/take-action", label: "Take Action" },
  { to: "/contact", label: "Contact Us" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />
        <nav className="site-nav" aria-label="Main">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink to="/donate" variant="outline">
          Donate
        </ButtonLink>
      </div>
    </header>
  );
}
