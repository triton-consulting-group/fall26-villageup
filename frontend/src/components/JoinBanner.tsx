import ButtonLink from "./ButtonLink";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  button: { to: string; label: string };
}

export default function JoinBanner({ eyebrow, title, description, button }: Props) {
  return (
    <div className="band">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <ButtonLink to={button.to} variant="navy">
        {button.label}
      </ButtonLink>
    </div>
  );
}
