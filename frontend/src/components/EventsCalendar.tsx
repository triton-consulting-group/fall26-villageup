import Placeholder from "./Placeholder";

const CALENDAR_ID = import.meta.env.VITE_GOOGLE_CALENDAR_ID as string | undefined;

function calendarUrl(id: string) {
  const params = new URLSearchParams({
    src: id,
    ctz: "America/Los_Angeles",
    mode: "MONTH",
    showPrint: "0",
    showTitle: "0",
  });
  return `https://calendar.google.com/calendar/embed?${params}`;
}

export default function EventsCalendar() {
  return (
    <div className="split events-calendar">
      <Placeholder label="Promotion for soonest upcoming event" className="events-calendar__promo" />
      <div>
        <p className="eyebrow">Check out our upcoming events</p>
        <h2 id="events">Google Calendar of Events</h2>
        <p className="events-calendar__description">[One-line description of calendar]</p>
        {CALENDAR_ID ? (
          <iframe
            className="events-calendar__frame"
            title="Village Up events calendar"
            src={calendarUrl(CALENDAR_ID)}
            loading="lazy"
          />
        ) : (
          <Placeholder label="Google Calendar integration" className="events-calendar__frame" />
        )}
      </div>
    </div>
  );
}
