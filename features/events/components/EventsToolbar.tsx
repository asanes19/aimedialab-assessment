"use client";

import { LayoutGrid, Table as TableIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { StatusFilter, ViewMode } from "@/features/events/types";

type EventsToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  view: ViewMode;
  onViewChange: (value: ViewMode) => void;
};

export function EventsToolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  view,
  onViewChange,
}: EventsToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          type="search"
          placeholder="Search events…"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="sm:max-w-xs"
        />

        <Select
          value={statusFilter}
          onValueChange={(value) => onStatusChange(value as StatusFilter)}
        >
          <SelectTrigger className="sm:w-44">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-1 self-start rounded-2xl border border-border p-1 sm:self-auto">
        <Button
          type="button"
          variant={view === "table" ? "default" : "ghost"}
          size="sm"
          aria-pressed={view === "table"}
          onClick={() => onViewChange("table")}
        >
          <TableIcon />
          Table
        </Button>
        <Button
          type="button"
          variant={view === "grid" ? "default" : "ghost"}
          size="sm"
          aria-pressed={view === "grid"}
          onClick={() => onViewChange("grid")}
        >
          <LayoutGrid />
          Grid
        </Button>
      </div>
    </div>
  );
}
