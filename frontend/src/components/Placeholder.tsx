interface Props {
  label: string;
  dark?: boolean;
  className?: string;
}

/** A labeled box standing in for a photo or embed that hasn't been supplied yet. */
export default function Placeholder({ label, dark, className = "" }: Props) {
  return (
    <div className={`placeholder${dark ? " placeholder--dark" : ""} ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
