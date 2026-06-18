import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { EventStatus } from "@/features/events/types";

// Color-coded per status: draft = gray, published = green, completed = blue.
// Dark-theme tints: translucent fill + matching border for a glassy chip.
const statusStyles: Record<EventStatus, string> = {
  draft: "border-white/10 bg-white/5 text-zinc-300",
  published: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  completed: "border-sky-400/20 bg-sky-400/10 text-sky-300",
};

const statusLabels: Record<EventStatus, string> = {
  draft: "Draft",
  published: "Published",
  completed: "Completed",
};

export function StatusBadge({
  status,
  className,
}: {
  status: EventStatus;
  className?: string;
}) {
  return (
    <Badge className={cn(statusStyles[status], className)}>
      {statusLabels[status]}
    </Badge>
  );
}
