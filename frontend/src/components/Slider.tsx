import type { Partner } from "../types";
import Marquee from "./Marquee";

interface Props {
  items: Partner[];
  label: string;
  duration?: number;
}

/** An endlessly scrolling row of partner/sponsor tiles. */
export default function Slider({ items, label, duration }: Props) {
  return (
    <Marquee
      items={items}
      label={label}
      duration={duration}
      renderItem={(partner) => (
        <div className="partner-tile">{partner.logoUrl ? <img src={partner.logoUrl} alt={partner.name} /> : partner.name}</div>
      )}
    />
  );
}
