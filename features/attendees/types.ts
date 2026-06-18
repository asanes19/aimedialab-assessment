// The canonical Attendee / TicketType shapes live in lib/types.ts. Re-export
// them here so the feature has a single import surface.
import type { Attendee, TicketType } from "@/lib/types";

export type { Attendee, TicketType };

/** Flip the check-in state for a single attendee, identified by id. */
export type ToggleCheckInHandler = (attendeeId: string) => void;
