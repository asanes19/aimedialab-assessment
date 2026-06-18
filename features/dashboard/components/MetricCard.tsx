import type { LucideIcon } from "lucide-react";

import { Card, CardHeader } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
}) {
  return (
    <Card className="relative overflow-hidden">
      {/* Gradient accent line along the top edge. */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
      <CardHeader>
        <div className="flex items-center justify-between">
          <span className="section-heading text-xs text-muted-foreground">
            {label}
          </span>
          <span className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a78bfa]">
            <Icon className="size-4" />
          </span>
        </div>
        <span className="text-gradient-brand text-4xl font-bold tabular-nums tracking-tight">
          {value}
        </span>
      </CardHeader>
    </Card>
  );
}
