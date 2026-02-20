import { Event } from "../data/events";
import { EventCard } from "./EventCard";

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  if (!events || events.length === 0) {
    return <p>No events available.</p>;
  }

  //Shows events filtered by date
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="event-list">
      {sortedEvents.map((event) => (
        <EventCard key={event.id} event={event} /> //Uses id as a key
      ))}
    </div>
  );
}
