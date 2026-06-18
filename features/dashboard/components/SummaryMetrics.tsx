import { CalendarClock, CalendarDays, Users } from "lucide-react";

import { MetricCard } from "@/features/dashboard/components/MetricCard";
import {
  getTotalAttendees,
  getTotalEvents,
  getUpcomingEventsThisMonth,
} from "@/features/dashboard/utils";
import { attendees, events } from "@/lib/data";

export function SummaryMetrics() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <MetricCard
        label="Total events"
        value={getTotalEvents(events)}
        icon={CalendarDays}
      />
      <MetricCard
        label="Total attendees"
        value={getTotalAttendees(attendees)}
        icon={Users}
      />
      <MetricCard
        label="Upcoming this month"
        value={getUpcomingEventsThisMonth(events)}
        icon={CalendarClock}
      />
    </div>
  );
}
