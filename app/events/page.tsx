"use client";

import { useEventFilters } from "@/features/events/hooks/useEventFilters";
import { EventsToolbar } from "@/features/events/components/EventsToolbar";
import { EventsTable } from "@/features/events/components/EventsTable";
import { EventsGrid } from "@/features/events/components/EventsGrid";

export default function EventsPage() {
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    view,
    setView,
    filteredEvents,
  } = useEventFilters();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading text-2xl">Events</h1>
        <p className="text-sm text-muted-foreground">
          Browse and manage all conference events.
        </p>
      </div>

      <EventsToolbar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        view={view}
        onViewChange={setView}
      />

      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          No events match your filters.
        </div>
      ) : view === "table" ? (
        <EventsTable events={filteredEvents} />
      ) : (
        <EventsGrid events={filteredEvents} />
      )}
    </div>
  );
}
