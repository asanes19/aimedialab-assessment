import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@/features/events/components/StatusBadge";
import type { EventWithCount } from "@/features/events/types";
import { formatEventDate } from "@/features/events/utils";

export function EventCard({ event }: { event: EventWithCount }) {
  return (
    <Link
      href={`/events/${event.id}`}
      className="block rounded-[min(var(--radius-4xl),24px)] outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>{event.name}</CardTitle>
            <StatusBadge status={event.status} />
          </div>
          <CardDescription>{formatEventDate(event.date)}</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{event.location}</span>
          <span className="tabular-nums">
            {event.ticketCount} {event.ticketCount === 1 ? "ticket" : "tickets"}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
