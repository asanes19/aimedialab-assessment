"use client";

import { Check, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Attendee, ToggleCheckInHandler } from "../types";

type CheckInToggleProps = {
  attendee: Attendee;
  onToggleCheckIn: ToggleCheckInHandler;
};

/**
 * Per-attendee check-in control. Stateless: it renders the current state from
 * `attendee.checkedIn` and delegates the flip to the lifted state owner via
 * `onToggleCheckIn`.
 */
export function CheckInToggle({ attendee, onToggleCheckIn }: CheckInToggleProps) {
  const { id, name, checkedIn } = attendee;

  return (
    <Button
      type="button"
      size="sm"
      variant={checkedIn ? "ghost" : "default"}
      onClick={() => onToggleCheckIn(id)}
      aria-pressed={checkedIn}
      aria-label={
        checkedIn ? `Undo check-in for ${name}` : `Check in ${name}`
      }
    >
      {checkedIn ? <Undo2 /> : <Check />}
      {checkedIn ? "Undo" : "Check in"}
    </Button>
  );
}
