export type SupporterIcon = "funding" | "mentorship" | "community";

const ICON_PATHS: Record<SupporterIcon, string[]> = {
  funding: ["M12 1v22", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
  mentorship: [
    "M9 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    "M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6",
    "M17 6.5a2.5 2.5 0 1 1 0 5",
    "M17 14c2.5 0 4 2 4 4.5",
  ],
  community: ["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"],
};

export default function Icon({ name }: { name: SupporterIcon }) {
  return (
    <span className="impact-card__icon">
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICON_PATHS[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
