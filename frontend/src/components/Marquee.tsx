import type { CSSProperties, ReactNode } from "react";

interface Props<T> {
  items: T[];
  label: string;
  renderItem: (item: T) => ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
}

// However many items come in, repeat them up to this count so the belt is
// wide enough to overflow the viewport and scroll continuously instead of
// visibly running out and resetting.
const MIN_ITEMS = 10;

/**
 * An endlessly scrolling row. The (possibly repeated) items are rendered
 * twice so the loop is seamless; the second copy is hidden from screen
 * readers. Pauses on hover and stops for people who prefer reduced motion.
 */
export default function Marquee<T>({ items, label, renderItem, duration = 40 }: Props<T>) {
  if (items.length === 0) return null;
  const repeats = Math.max(1, Math.ceil(MIN_ITEMS / items.length));
  const loop = Array.from({ length: repeats }, () => items).flat();
  // Scale duration with the repeats so the scroll speed (px/s) stays the
  // same regardless of how many times the short list got padded out.
  const loopDuration = duration * repeats;

  return (
    <div className="marquee" aria-label={label} role="region">
      <ul className="marquee__track" style={{ "--marquee-duration": `${loopDuration}s` } as CSSProperties}>
        {loop.map((item, i) => (
          <li key={`a${i}`}>{renderItem(item)}</li>
        ))}
        {loop.map((item, i) => (
          <li key={`b${i}`} aria-hidden="true">
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}
