import type { Event, EventStatus } from "@/lib/types";

// The domain types live in lib/types.ts and are re-exported here so feature
// code imports from a single, feature-local module.
export type { Event, TicketType, EventStatus, Attendee } from "@/lib/types";

// View + filter state shared across the events feature.
export type ViewMode = "table" | "grid";
export type StatusFilter = EventStatus | "all";

// An Event augmented with its derived registered-attendee count.
// (Ticket count = number of attendees whose eventId matches this event.)
export type EventWithCount = Event & { ticketCount: number };
