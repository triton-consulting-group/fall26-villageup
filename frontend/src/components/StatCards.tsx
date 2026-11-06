import { api, useApi } from "../api";

export default function StatCards() {
  const { data: stats } = useApi(api.stats);

  return (
    <section className="stat-cards" aria-label="Our impact in numbers">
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
