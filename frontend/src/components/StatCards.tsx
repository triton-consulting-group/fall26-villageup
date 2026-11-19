import { api, useApi } from "../api";

interface Props {
  /** "standalone": no hero above reserving overlap space, so sit in normal flow. */
  variant?: "standalone";
}

export default function StatCards({ variant }: Props = {}) {
  const { data: stats } = useApi(api.stats);

  return (
    <section
      className={`stat-cards${variant ? ` stat-cards--${variant}` : ""}`}
      aria-label="Our impact in numbers"
    >
      <div className="container">
        <ul className="stat-cards__grid">
          {(stats ?? []).map((stat) => (
            <li key={stat.label} className="stat-card">
              <p className="stat-card__value">{stat.value}</p>
              <p className="stat-card__label">{stat.label}</p>
              <p className="stat-card__detail">{stat.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
