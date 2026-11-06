import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "navy" | "outline" | "outline-light";

interface Props {
  to: string;
  variant?: Variant;
  block?: boolean;
  children: ReactNode;
}

/** A link styled as a button. Internal paths use the router; full URLs open normally. */
export default function ButtonLink({ to, variant = "primary", block, children }: Props) {
  const className = `button button--${variant}${block ? " button--block" : ""}`;
  if (/^(https?:|mailto:)/.test(to)) {
    return (
      <a className={className} href={to}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  );
}
