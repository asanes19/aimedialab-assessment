export type EventStatus = "draft" | "published" | "completed";

export type TicketType = {
  id: string;
  name: string; // e.g. "General", "VIP", "Early Bird"
  price: number; // positive number
  quantity: number; // total available
};

export type Event = {
  id: string;
  name: string;
  date: string; // ISO format, mix of past and upcoming dates in 2026
  location: string;
  status: EventStatus;
  ticketTypes: TicketType[];
};

export type Attendee = {
  id: string;
  eventId: string; // must match a real Event id
  name: string;
  email: string;
  ticketTypeId: string; // must match a ticket type id within that event
  checkedIn: boolean;
  registeredAt: string; // ISO date, used for "registrations over time" chart
};
