"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, CircleCheck, Plus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AttendeesTable } from "@/features/attendees/components/AttendeesTable";
import { StatusBadge } from "@/features/events/components/StatusBadge";
import { useEventDetail } from "@/features/events/hooks/useEventDetail";
import { formatEventDate } from "@/features/events/utils";
import { TicketForm } from "@/features/tickets/components/TicketForm";

// Decorative capacity bar only. A stable pseudo-percentage (40–85%) hashed from
// the ticket id so each card shows a plausible, consistent fill. NOT wired to
// real attendee/sales data.
function decorativeSoldPercent(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return 40 + (hash % 46);
}

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  // Key the stateful view by event id so navigating between events remounts it
  // with freshly-seeded local state instead of reusing the previous event's.
  return <EventDetailView key={id} eventId={id} />;
}

function EventDetailView({ eventId }: { eventId: string }) {
  const {
    event,
    attendees,
    ticketTypes,
    checkedInCount,
    ticketDialogOpen,
    setTicketDialogOpen,
    onToggleCheckIn,
    onAddTicket,
  } = useEventDetail(eventId);

  if (!event) {
    return (
      <div className="space-y-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">
          No event found for id <span className="font-mono">{eventId}</span>.
        </p>
      </div>
    );
  }

  const eventDate = formatEventDate(event.date, "long");

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <BackLink />
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {event.name}
          </h1>
          <StatusBadge status={event.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {eventDate} · {event.location}
        </p>
      </div>

      {/* Live stats — re-render whenever a check-in toggles. */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={<Users className="size-4" />}
          label="Registered"
          value={attendees.length}
        />
        <StatCard
          icon={<CircleCheck className="size-4" />}
          label="Checked in"
          value={checkedInCount}
        />
        <StatCard
          icon={<Users className="size-4" />}
          label="Not checked in"
          value={attendees.length - checkedInCount}
        />
      </div>

      <AttendeesTable
        attendees={attendees}
        ticketTypes={ticketTypes}
        onToggleCheckIn={onToggleCheckIn}
      />

      <section className="space-y-4 rounded-2xl border border-border bg-card p-4 shadow-xl shadow-black/40 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="section-heading text-lg text-foreground">Tickets</h2>

          <Dialog open={ticketDialogOpen} onOpenChange={setTicketDialogOpen}>
            <DialogTrigger
              render={
                <Button>
                  <Plus />
                  Add ticket type
                </Button>
              }
            />
            <DialogContent className="border border-white/10 bg-popover/80 shadow-xl shadow-black/40 backdrop-blur-2xl supports-backdrop-filter:bg-popover/70 sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add ticket type</DialogTitle>
                <DialogDescription>
                  Create a new ticket type for this event.
                </DialogDescription>
              </DialogHeader>
              <TicketForm
                ticketTypes={ticketTypes}
                onAddTicket={onAddTicket}
              />
            </DialogContent>
          </Dialog>
        </div>

        {ticketTypes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No ticket types yet. Add one to get started.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ticketTypes.map((ticket) => {
              const sold = decorativeSoldPercent(ticket.id);
              return (
                <li
                  key={ticket.id}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/30 backdrop-blur-md"
                >
                  {/* Gradient accent line along the top edge. */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />

                  <h3 className="font-semibold text-foreground">
                    {ticket.name}
                  </h3>
                  <p className="text-gradient-brand mt-1 text-3xl font-bold tracking-tight tabular-nums">
                    ${ticket.price}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                    {ticket.quantity} available
                  </p>

                  {/* Decorative capacity bar — not real sales data. */}
                  <div className="mt-4 space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-brand"
                        style={{ width: `${sold}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {sold}% sold
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-xl shadow-black/40 backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="text-gradient-brand [&_svg]:stroke-[#8b5cf6]">{icon}</span>
        {label}
      </div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
        {value}
      </p>
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/events"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <ChevronLeft className="size-4" />
      All events
    </Link>
  );
}
