import { AttendeesByTicketTypeChart } from "@/features/dashboard/components/AttendeesByTicketTypeChart";
import { CheckInRateChart } from "@/features/dashboard/components/CheckInRateChart";
import { EventsByStatusChart } from "@/features/dashboard/components/EventsByStatusChart";
import { SummaryMetrics } from "@/features/dashboard/components/SummaryMetrics";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <header className="space-y-1">
        <h1 className="text-gradient-brand section-heading font-heading text-3xl">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening across your events
        </p>
      </header>

      <SummaryMetrics />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <AttendeesByTicketTypeChart />
        <EventsByStatusChart />
        <CheckInRateChart />
      </div>
    </div>
  );
}
