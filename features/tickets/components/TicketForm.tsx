"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { TicketType } from "@/lib/types";

type TicketFormProps = {
  // Current ticket types for this event — used for duplicate-name validation.
  // The form does NOT own this list; the parent holds it in state.
  ticketTypes: TicketType[];
  onAddTicket: (ticket: TicketType) => void;
};

type FieldErrors = {
  name?: string;
  price?: string;
  quantity?: string;
};

export function TicketForm({ ticketTypes, onAddTicket }: TicketFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    const trimmedName = name.trim();
    if (!trimmedName) {
      next.name = "Name is required.";
    } else if (
      ticketTypes.some(
        (t) => t.name.trim().toLowerCase() === trimmedName.toLowerCase()
      )
    ) {
      next.name = "A ticket type with this name already exists.";
    }

    const priceValue = Number(price);
    if (price.trim() === "" || Number.isNaN(priceValue)) {
      next.price = "Enter a valid price.";
    } else if (priceValue < 0) {
      next.price = "Price must be 0 or more.";
    }

    const quantityValue = Number(quantity);
    if (quantity.trim() === "" || Number.isNaN(quantityValue)) {
      next.quantity = "Enter a valid quantity.";
    } else if (quantityValue < 0) {
      next.quantity = "Quantity must be 0 or more.";
    }

    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddTicket({
      id: `tt-${crypto.randomUUID()}`,
      name: name.trim(),
      price: Number(price),
      quantity: Number(quantity),
    });

    // Reset for the next entry.
    setName("");
    setPrice("");
    setQuantity("");
    setErrors({});
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-3 sm:grid-cols-[1fr_7rem_7rem_auto] sm:items-start"
    >
      <div className="space-y-1">
        <Input
          placeholder="Ticket name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-label="Ticket name"
        />
        {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
      </div>

      <div className="space-y-1">
        <Input
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          aria-invalid={Boolean(errors.price)}
          aria-label="Price"
        />
        {errors.price && <p className="text-xs text-red-400">{errors.price}</p>}
      </div>

      <div className="space-y-1">
        <Input
          type="number"
          inputMode="numeric"
          min={0}
          step="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          aria-invalid={Boolean(errors.quantity)}
          aria-label="Quantity"
        />
        {errors.quantity && (
          <p className="text-xs text-red-400">{errors.quantity}</p>
        )}
      </div>

      <Button type="submit">Add</Button>
    </form>
  );
}
