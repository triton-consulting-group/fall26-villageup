import ButtonLink from "./ButtonLink";
import { LINKS } from "../links";

export default function TalentLaunchpad() {
  return (
    <div className="band">
      <div>
        <p className="eyebrow">Talent launchpad</p>
        <h2>Connecting students and early-career talent with founders</h2>
        <p>[Short description of the internship and talent program]</p>
      </div>
      <ButtonLink to={LINKS.linktree} variant="navy">
        Explore opportunities
      </ButtonLink>
    </div>
  );
}
