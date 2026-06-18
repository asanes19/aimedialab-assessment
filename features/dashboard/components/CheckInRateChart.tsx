"use client";

import type { EChartsOption } from "echarts";
import ReactECharts from "echarts-for-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCheckInStats } from "@/features/dashboard/utils";
import { attendees } from "@/lib/data";

export function CheckInRateChart() {
  const stats = getCheckInStats(attendees);
  const ratePct = Math.round(stats.rate * 100);

  // Categories ordered top-to-bottom; ECharts category axis renders bottom-up,
  // so list "Not checked in" first to keep "Checked in" on top.
  const categories = ["Not checked in", "Checked in"];
  const values = [stats.notCheckedIn, stats.checkedIn];

  const option: EChartsOption = {
    backgroundColor: "transparent",
    grid: { top: 16, right: 24, bottom: 24, left: 40, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: "rgba(21, 21, 29, 0.95)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      textStyle: { color: "#e9e9f0" },
    },
    xAxis: {
      type: "value",
      minInterval: 1,
      axisLabel: { color: "rgba(233, 233, 240, 0.7)" },
      splitLine: { lineStyle: { color: "rgba(255, 255, 255, 0.06)" } },
    },
    yAxis: {
      type: "category",
      data: categories,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: "rgba(255, 255, 255, 0.15)" } },
      axisLabel: { color: "rgba(233, 233, 240, 0.7)" },
    },
    series: [
      {
        name: "Attendees",
        type: "bar",
        data: values,
        barMaxWidth: 56,
        label: {
          show: true,
          position: "right",
          color: "rgba(233, 233, 240, 0.85)",
        },
        itemStyle: {
          // Blue -> purple horizontal gradient matching the brand accent.
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: "#7aa5d6" },
              { offset: 1, color: "#8b5cf6" },
            ],
          },
          borderRadius: [0, 6, 6, 0],
        },
      },
    ],
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="section-heading">Check-in rate</CardTitle>
        <CardDescription>
          {ratePct}% checked in ({stats.checkedIn} of {stats.total} attendees)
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
