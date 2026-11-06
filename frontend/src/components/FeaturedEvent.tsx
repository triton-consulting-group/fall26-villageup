import { Link } from "react-router-dom";
import { api, useApi } from "../api";
import ButtonLink from "./ButtonLink";
import Placeholder from "./Placeholder";

export default function FeaturedEvent() {
  const { data: event } = useApi(api.featuredEvent);
  if (!event) return null;

  return (
    <div className="split featured-event">
      {event.imageUrl ? (
        <div className="featured-event__photo placeholder">
          <img src={event.imageUrl} alt="" />
        </div>
      ) : (
        <Placeholder label="[Photo of current program]" className="featured-event__photo" />
      )}
      <div>
        <p className="eyebrow">Recent events</p>
        <h2>{event.name}</h2>
        <p className="featured-event__takeaway">{event.takeaway}</p>
        <dl className="event-facts">
          <div>
            <dt>When</dt>
            <dd>{event.when}</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{event.where}</dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd>{event.cost}</dd>
          </div>
        </dl>
        <div className="featured-event__actions">
          <ButtonLink to={event.signupUrl}>Save your spot</ButtonLink>
          <Link className="text-link" to="/what-we-do#events">
            All events →
          </Link>
        </div>
      </div>
    </div>
  );
}
