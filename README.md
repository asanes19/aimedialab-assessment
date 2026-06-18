# Events Ops Dashboard

An internal dashboard for managing conference events, attendees, and tickets.

## Overview

Events Ops Dashboard is a control panel for an events operations team. It surfaces summary metrics and charts across all events, lets you browse, search, and filter the event catalogue, and drills into a single event to manage live attendee check-in and ticket types. It's a frontend prototype built around in-memory mock data — there's no backend or persistence, so changes live only for the session.

## Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (component primitives, built on Base UI)
- **Apache ECharts** (via `echarts-for-react`)

> Frontend prototype only — all data is in-memory mock data from `lib/data.ts`. There is no API or database.

## Getting Started

```bash
# 1. Clone
git clone <repo-url>
cd aimedialab

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To produce an optimized production build:

```bash
npm run build
npm run start   # serve the production build
```

## Architecture

The project uses a **feature-based** structure. The guiding principle: feature-specific code lives inside its feature; only genuinely shared code is promoted to `lib/` or `components/`.

```
app/                    Thin route files — composition only, no business logic
  page.tsx              Dashboard (metrics + charts)
  events/page.tsx       Events list (search/filter, table/grid)
  events/[id]/page.tsx  Event detail (live check-in, tickets)

features/<name>/        Self-contained feature modules
  events/               Event list, filters, cards/table, status badge
  attendees/            Attendees table + check-in toggle
  dashboard/            Summary metrics + charts
  tickets/              Ticket type form + validation
    components/         Feature UI
    hooks/              Feature state/logic (e.g. useEventFilters)
    utils.ts            Pure data-shaping helpers
    types.ts            Feature-local types (re-exported from lib where shared)

components/ui/          Shared shadcn/ui primitives (Button, Table, Dialog, …)
components/             Shared layout (Sidebar, Footer)

lib/
  types.ts              Shared domain types (Event, Attendee, TicketType, …)
  data.ts               In-memory mock data
  utils.ts              Shared helpers (cn)
```

Route files in `app/` stay deliberately thin — they wire features together and own page-level state, while the actual UI and logic live in `features/`.

## Key Implementation Notes

- **Live check-in** — Attendee state is lifted to the event detail page (`app/events/[id]/page.tsx`), so the attendees table and the stat cards both read from a single source of truth and stay in sync. Toggling a check-in updates the counts instantly.
- **Data-shaping pattern** — Derived data (metrics, chart series, filtered lists) is computed by pure functions that take data as arguments, keeping components presentational and easy to reason about.
- **Server vs. client components** — Server components are the default; the `"use client"` boundary is only crossed where it's actually needed (interactivity, stateful filters, ECharts).
- **Hydration-safe dates** — Date formatting pins an explicit locale and time zone (`en-US`, UTC), so server-rendered and client-rendered output match and there's no hydration drift.

## Features

- **Dashboard** — Three summary metrics plus charts (events by status, check-in rate, attendees by ticket type).
- **Events list** — Search and status filtering, with switchable table and grid views. Table rows are fully clickable (keyboard accessible).
- **Event detail** — Live attendee check-in with synced stat cards, and a paginated attendees table.
- **Ticket management** — Add ticket types through a modal form with validation (required name, no duplicate names, non-negative price/quantity).

## Possible Improvements / With More Time

These were conscious scoping decisions for a time-boxed task rather than oversights:

- **Real persistence** — Replace the in-memory mock data with a real API and manage server state with React Query (caching, optimistic updates, invalidation).
- **`useEventDetail` hook** — Extract the event detail page's lifted state and handlers into a dedicated hook to thin the route file, matching the pattern used by `useEventFilters`.
- **Registrations-over-time chart** — Add a time-series chart of registrations using the `registeredAt` field already present on attendees.
- **Authentication & authorization** — Gate the dashboard behind auth and scope actions to roles.
- **Tests** — Add unit tests for the pure data-shaping utilities and component tests for the interactive flows (check-in toggle, ticket validation) using a Vitest + React Testing Library setup.
