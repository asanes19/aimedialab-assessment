import { EventCard } from "@/features/events/components/EventCard";
import type { EventWithCount } from "@/features/events/types";

export function EventsGrid({ events }: { events: EventWithCount[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
