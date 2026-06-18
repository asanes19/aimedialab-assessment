"use client";

import type { EChartsOption } from "echarts";
import ReactECharts from "echarts-for-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getEventsByStatus } from "@/features/dashboard/utils";
import { events } from "@/lib/data";

const STATUS_LABELS: Record<string, string> = {
  draft: "Draft",
  published: "Published",
  completed: "Completed",
};

// Brand gradient palette, blue -> purple, one stop per status slice.
const SLICE_COLORS = ["#7aa5d6", "#8b5cf6", "#a78bfa"];

export function EventsByStatusChart() {
  const data = getEventsByStatus(events);

  const option: EChartsOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(21, 21, 29, 0.95)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      textStyle: { color: "#e9e9f0" },
    },
    legend: {
      bottom: 0,
      textStyle: { color: "rgba(233, 233, 240, 0.7)" },
      icon: "circle",
    },
    series: [
      {
        name: "Events by status",
        type: "pie",
        radius: ["52%", "72%"],
        center: ["50%", "44%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderColor: "#0a0a0f",
          borderWidth: 2,
        },
        label: { show: false },
        labelLine: { show: false },
        data: data.map((d, i) => ({
          name: STATUS_LABELS[d.status] ?? d.status,
          value: d.count,
          itemStyle: { color: SLICE_COLORS[i % SLICE_COLORS.length] },
        })),
      },
    ],
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="section-heading">Events by status</CardTitle>
        <CardDescription>
          All events grouped by their current status
        </CardDescription>
      </CardHeader>
      <div className="px-(--card-spacing)">
        <ReactECharts
          option={option}
          style={{ height: 320, width: "100%" }}
          notMerge
        />
      </div>
    </Card>
  );
}
