import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Village Up San Diego home">
      <img className="logo__mark" src="/images/village-up-logo.png" alt="" aria-hidden="true" />
      <span className="logo__text" aria-hidden="true">
        <span className="logo__name">Village Up</span>
        <span className="logo__place">San Diego</span>
      </span>
    </Link>
  );
}
