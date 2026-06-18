/**
 * Format an ISO date string for display. Fixed locale + UTC so server and
 * client render identically (no hydration drift). List views use the compact
 * "short" month; the detail view uses the full "long" month.
 */
export function formatEventDate(
  date: string,
  monthStyle: "short" | "long" = "short"
): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: monthStyle,
    day: "numeric",
    timeZone: "UTC",
  });
}
