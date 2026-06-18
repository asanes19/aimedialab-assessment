"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Attendee, TicketType, ToggleCheckInHandler } from "../types";
import { CheckInToggle } from "./CheckInToggle";

const PAGE_SIZE = 10;

type AttendeesTableProps = {
  /** Attendees already filtered to the current event. */
  attendees: Attendee[];
  /** Ticket types for the current event, used to resolve ticketTypeId -> name. */
  ticketTypes: TicketType[];
  onToggleCheckIn: ToggleCheckInHandler;
};

export function AttendeesTable({
  attendees,
  ticketTypes,
  onToggleCheckIn,
}: AttendeesTableProps) {
  const [page, setPage] = useState(1);

  const ticketTypeNames = useMemo(
    () => new Map(ticketTypes.map((t) => [t.id, t.name])),
    [ticketTypes]
  );

  const totalPages = Math.max(1, Math.ceil(attendees.length / PAGE_SIZE));
  // Clamp in case the list shrank below the current page (defensive — toggling
  // check-in doesn't change the count, but keeps the indicator honest).
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageRows = attendees.slice(start, start + PAGE_SIZE);

  if (attendees.length === 0) {
    return (
      <div className="rounded-2xl border border-border p-8 text-center text-sm text-muted-foreground">
        No attendees registered for this event yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Ticket type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Check-in</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.map((attendee) => (
              <TableRow key={attendee.id}>
                <TableCell className="font-medium text-foreground">
                  {attendee.name}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {attendee.email}
                </TableCell>
                <TableCell>
                  {ticketTypeNames.get(attendee.ticketTypeId) ?? "—"}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      attendee.checkedIn
                        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                        : "border-white/10 bg-white/5 text-zinc-400"
                    )}
                  >
                    {attendee.checkedIn ? "Checked in" : "Not checked in"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <CheckInToggle
                    attendee={attendee}
                    onToggleCheckIn={onToggleCheckIn}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {start + 1}–{start + pageRows.length} of {attendees.length}
        </span>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
          >
            <ChevronLeft />
            Previous
          </Button>
          <span className="tabular-nums">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
          >
            Next
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
