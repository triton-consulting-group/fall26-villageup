import { Link } from "react-router-dom";
import { api, useApi } from "../api";
import type { Program, ProgramIcon as IconName } from "../types";

const ICON_PATHS: Record<IconName, string[]> = {
  chat: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z", "M8.5 11h.01M12 11h.01M15.5 11h.01"],
  people: [
    "M9 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6",
    "M17 6.5a2.5 2.5 0 1 1 0 5",
    "M17 14c2.5 0 4 2 4 4.5",
  ],
  heart: ["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"],
};

function ProgramIcon({ name }: { name: IconName }) {
  return (
    <span className="program-card__icon">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {ICON_PATHS[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}

interface Props {
  columns: 1 | 2 | 4;
  /** Restrict the grid to these program slugs, in that order. */
  only?: string[];
}

export default function ProgramGrid({ columns, only }: Props) {
  const { data: programs } = useApi(api.programs);
  const shown: Program[] = only
    ? only.map((slug) => programs?.find((p) => p.slug === slug)).filter((p): p is Program => p != null)
    : programs ?? [];

  return (
    <ul className={`program-grid program-grid--${columns}`}>
      {shown.map((program) => (
        <li key={program.slug}>
          <article className="program-card" id={program.slug}>
            <ProgramIcon name={program.icon} />
            <h3>{program.name}</h3>
            <p>{program.description}</p>
            <Link className="text-link" to={program.href} aria-label={`Learn more about ${program.name}`}>
              Learn more →
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
