import type { CSSProperties, ReactNode } from "react";

interface Props<T> {
  items: T[];
  label: string;
  renderItem: (item: T) => ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
}

/**
 * An endlessly scrolling row. The items are rendered twice so the loop is
 * seamless; the second copy is hidden from screen readers. Pauses on hover and
 * stops for people who prefer reduced motion.
 */
export default function Marquee<T>({ items, label, renderItem, duration = 40 }: Props<T>) {
  if (items.length === 0) return null;
  return (
    <div className="marquee" aria-label={label} role="region">
      <ul className="marquee__track" style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
        {items.map((item, i) => (
          <li key={`a${i}`}>{renderItem(item)}</li>
        ))}
        {items.map((item, i) => (
          <li key={`b${i}`} aria-hidden="true">
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}
