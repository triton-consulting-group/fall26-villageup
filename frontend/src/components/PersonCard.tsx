import Placeholder from "./Placeholder";
import type { Person } from "../data/people";

interface Props {
  person: Person;
  /** "tall": photo above name (directors). "row": photo beside name (advisors). "tile": compact square (team). */
  layout: "tall" | "row" | "tile";
}

export default function PersonCard({ person, layout }: Props) {
  return (
    <article className={`person person--${layout}`}>
      <Placeholder label={`[${person.name} photo]`} className="person-photo" />
      <div>
        <h3>{person.name}</h3>
        <p>{person.role}</p>
      </div>
    </article>
  );
}
