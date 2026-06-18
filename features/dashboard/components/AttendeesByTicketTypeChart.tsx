"use client";

import type { EChartsOption } from "echarts";
import ReactECharts from "echarts-for-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAttendeesByTicketType } from "@/features/dashboard/utils";
import { attendees, events } from "@/lib/data";

export function AttendeesByTicketTypeChart() {
  const data = getAttendeesByTicketType(events, attendees);

  const option: EChartsOption = {
    backgroundColor: "transparent",
    grid: { top: 16, right: 16, bottom: 24, left: 40, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: "rgba(21, 21, 29, 0.95)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      textStyle: { color: "#e9e9f0" },
    },
    xAxis: {
      type: "category",
      data: data.map((d) => d.name),
      axisTick: { alignWithLabel: true },
      axisLine: { lineStyle: { color: "rgba(255, 255, 255, 0.15)" } },
      axisLabel: { color: "rgba(233, 233, 240, 0.7)" },
    },
    yAxis: {
      type: "value",
      minInterval: 1,
      axisLabel: { color: "rgba(233, 233, 240, 0.7)" },
      splitLine: { lineStyle: { color: "rgba(255, 255, 255, 0.06)" } },
    },
    series: [
      {
        name: "Attendees",
        type: "bar",
        data: data.map((d) => d.count),
        barMaxWidth: 56,
        itemStyle: {
          // Blue -> purple vertical gradient matching the brand accent.
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "#8b5cf6" },
              { offset: 1, color: "#7aa5d6" },
            ],
          },
          borderRadius: [6, 6, 0, 0],
        },
      },
    ],
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="section-heading">
          Attendees by ticket type
        </CardTitle>
        <CardDescription>
          Total attendees grouped by their ticket tier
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
