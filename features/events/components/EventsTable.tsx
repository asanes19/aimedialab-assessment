"use client";

import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/features/events/components/StatusBadge";
import type { EventWithCount } from "@/features/events/types";
import { formatEventDate } from "@/features/events/utils";

export function EventsTable({ events }: { events: EventWithCount[] }) {
  const router = useRouter();

  return (
    <div className="rounded-2xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Tickets</TableHead>
            <TableHead className="w-10" aria-label="Actions" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => {
            const href = `/events/${event.id}`;
            const navigate = () => router.push(href);

            return (
              <TableRow
                key={event.id}
                className="group cursor-pointer hover:bg-white/5"
                role="button"
                tabIndex={0}
                aria-label={`View ${event.name}`}
                onClick={navigate}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate();
                  }
                }}
              >
                <TableCell className="font-medium text-foreground">
                  {event.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatEventDate(event.date)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {event.location}
                </TableCell>
                <TableCell>
                  <StatusBadge status={event.status} />
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {event.ticketCount}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  <ChevronRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
