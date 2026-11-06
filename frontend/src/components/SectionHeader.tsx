import { Link } from "react-router-dom";

interface Props {
  eyebrow: string;
  title: string;
  link?: { to: string; label: string };
  id?: string;
}

export default function SectionHeader({ eyebrow, title, link, id }: Props) {
  return (
    <div className="section-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {link && (
        <Link className="section-header__link" to={link.to}>
          {link.label} →
        </Link>
      )}
    </div>
  );
}
