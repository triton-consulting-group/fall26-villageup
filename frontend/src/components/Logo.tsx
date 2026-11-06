import { Link } from "react-router-dom";

// TODO: replace the "VU" mark with the real logo exported from Figma
// (drop it in frontend/public/ and render an <img> here).
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Village Up San Diego home">
      <span className="logo__mark" aria-hidden="true">
        VU
      </span>
      <span className="logo__text" aria-hidden="true">
        <span className="logo__name">Village Up</span>
        <span className="logo__place">San Diego</span>
      </span>
    </Link>
  );
}
