"use client";

import { useMemo, useState } from "react";

import { events as allEvents, attendees } from "@/lib/data";
import type {
  EventWithCount,
  StatusFilter,
  ViewMode,
} from "@/features/events/types";

export function useEventFilters() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [view, setView] = useState<ViewMode>("table");

  // Registered-attendee count per event id, derived from the attendees array.
  // Recomputed only if the source data changes (it's static here, so once).
  const countsByEvent = useMemo(() => {
    const map = new Map<string, number>();
    for (const attendee of attendees) {
      map.set(attendee.eventId, (map.get(attendee.eventId) ?? 0) + 1);
    }
    return map;
  }, []);

  // Single source of filtering: name (case-insensitive) AND status.
  const filteredEvents = useMemo<EventWithCount[]>(() => {
    const query = search.trim().toLowerCase();

    return allEvents
      .filter((event) => {
        const matchesName =
          query === "" || event.name.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" || event.status === statusFilter;
        return matchesName && matchesStatus;
      })
      .map((event) => ({
        ...event,
        ticketCount: countsByEvent.get(event.id) ?? 0,
      }));
  }, [search, statusFilter, countsByEvent]);

  return {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    view,
    setView,
    filteredEvents,
  };
}
