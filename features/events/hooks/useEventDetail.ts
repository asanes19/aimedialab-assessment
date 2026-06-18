"use client";

import { useMemo, useState } from "react";

import { attendees as allAttendees, events } from "@/lib/data";
import type { Attendee, TicketType } from "@/lib/types";

/**
 * Encapsulates the stateful logic for a single event's detail view.
 *
 * State is seeded once from the seed data (via lazy useState initializers). The
 * detail page remounts this hook's host component whenever the route id changes
 * (`key={id}`), which is what re-seeds the state cleanly for the new event — so
 * `eventId` is read once at mount, matching the original inline behavior.
 */
export function useEventDetail(eventId: string) {
  const event = events.find((e) => e.id === eventId);

  // Lifted state: seed once from the seed data, filtered to this event. Both the
  // stats and the table read from this single source of truth.
  const [attendees, setAttendees] = useState<Attendee[]>(() =>
    allAttendees.filter((a) => a.eventId === eventId)
  );

  // Lifted ticket state: seeded once from the event's ticket types. Both the
  // list and the TicketForm's duplicate check read from this state, so a newly
  // added ticket shows up immediately.
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>(
    () => event?.ticketTypes ?? []
  );

  // Controls the "Add ticket type" modal. Kept here so a successful add can
  // close it; validation errors leave it open because onAddTicket only fires
  // after the form validates.
  const [ticketDialogOpen, setTicketDialogOpen] = useState(false);

  const onToggleCheckIn = (attendeeId: string) => {
    setAttendees((prev) =>
      prev.map((a) =>
        a.id === attendeeId ? { ...a, checkedIn: !a.checkedIn } : a
      )
    );
  };

  const onAddTicket = (ticket: TicketType) => {
    setTicketTypes((prev) => [...prev, ticket]);
    setTicketDialogOpen(false);
  };

  const checkedInCount = useMemo(
    () => attendees.filter((a) => a.checkedIn).length,
    [attendees]
  );

  return {
    event,
    attendees,
    ticketTypes,
    checkedInCount,
    ticketDialogOpen,
    setTicketDialogOpen,
    onToggleCheckIn,
    onAddTicket,
  };
}
