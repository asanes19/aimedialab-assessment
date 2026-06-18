import type { Attendee, Event, EventStatus } from "@/lib/types";

/** Total number of events. */
export function getTotalEvents(events: Event[]): number {
  return events.length;
}

/** Total number of attendees across all events. */
export function getTotalAttendees(attendees: Attendee[]): number {
  return attendees.length;
}

/**
 * Count events whose date falls in the same calendar month as `now`
 * and is still in the future (date strictly after `now`).
 */
export function getUpcomingEventsThisMonth(
  events: Event[],
  now: Date = new Date()
): number {
  return events.filter((event) => {
    const date = new Date(event.date);
    return (
      date.getTime() > now.getTime() &&
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth()
    );
  }).length;
}

export type TicketTypeCount = {
  /** Human-readable ticket type name, e.g. "General", "VIP". */
  name: string;
  /** Number of attendees holding this ticket type. */
  count: number;
};

/**
 * Group all attendees by their ticket type *name* (not id) and count each.
 * Ticket type names are shared across events (e.g. several events have a
 * "General" tier), so counts are aggregated by name. Sorted by count desc.
 */
export function getAttendeesByTicketType(
  events: Event[],
  attendees: Attendee[]
): TicketTypeCount[] {
  // Map each ticketTypeId -> its display name across every event.
  const ticketTypeNameById = new Map<string, string>();
  for (const event of events) {
    for (const ticketType of event.ticketTypes) {
      ticketTypeNameById.set(ticketType.id, ticketType.name);
    }
  }

  const countByName = new Map<string, number>();
  for (const attendee of attendees) {
    const name = ticketTypeNameById.get(attendee.ticketTypeId);
    if (!name) continue; // skip attendees with an unknown ticket type
    countByName.set(name, (countByName.get(name) ?? 0) + 1);
  }

  return Array.from(countByName, ([name, count]) => ({ name, count })).sort(
    (a, b) => b.count - a.count
  );
}

export type StatusCount = {
  /** Event status, e.g. "draft" | "published" | "completed". */
  status: EventStatus;
  /** Number of events with this status. */
  count: number;
};

// Fixed display order so the donut slices are stable regardless of data order.
const STATUS_ORDER: EventStatus[] = ["draft", "published", "completed"];

/**
 * Count events grouped by status, always returning all known statuses in a
 * fixed order (zero-count statuses included so the legend stays consistent).
 */
export function getEventsByStatus(events: Event[]): StatusCount[] {
  const countByStatus = new Map<EventStatus, number>();
  for (const event of events) {
    countByStatus.set(event.status, (countByStatus.get(event.status) ?? 0) + 1);
  }

  return STATUS_ORDER.map((status) => ({
    status,
    count: countByStatus.get(status) ?? 0,
  }));
}

export type CheckInStats = {
  /** Number of attendees who have checked in. */
  checkedIn: number;
  /** Number of attendees who have not checked in. */
  notCheckedIn: number;
  /** Total attendees considered. */
  total: number;
  /** Fraction checked in, 0–1 (0 when there are no attendees). */
  rate: number;
};

/**
 * Split attendees into checked-in vs not, with the overall check-in rate.
 */
export function getCheckInStats(attendees: Attendee[]): CheckInStats {
  const checkedIn = attendees.filter((a) => a.checkedIn).length;
  const total = attendees.length;
  return {
    checkedIn,
    notCheckedIn: total - checkedIn,
    total,
    rate: total === 0 ? 0 : checkedIn / total,
  };
}
