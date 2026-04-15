import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { MAX_DESCRIPTION_LENGTH } from "@/lib/constants";
import type { ApiError, CreateTicketPayload, Ticket, TicketCategory, TicketStatus } from "@/lib/types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatRelativeTime(dateString: string): string {
  const now = new Date().getTime();
  const target = new Date(dateString).getTime();
  const diffInSeconds = Math.max(1, Math.floor((now - target) / 1000));

  const units = [
    { label: "year", seconds: 31_536_000 },
    { label: "month", seconds: 2_592_000 },
    { label: "day", seconds: 86_400 },
    { label: "hour", seconds: 3_600 },
    { label: "minute", seconds: 60 },
  ] as const;

  for (const unit of units) {
    if (diffInSeconds >= unit.seconds) {
      const value = Math.floor(diffInSeconds / unit.seconds);
      return `${value} ${unit.label}${value === 1 ? "" : "s"} ago`;
    }
  }

  return "Just now";
}

export function formatDateTime(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function truncateText(value: string, maxLength: number): string {
  return value.length <= maxLength ? value : `${value.slice(0, maxLength - 1)}…`;
}

export function buildApiError(error: string, code: string): ApiError {
  return { error, code };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateCreateTicketPayload(payload: CreateTicketPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!payload.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!validateEmail(payload.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!payload.description.trim()) {
    errors.description = "Please describe the issue.";
  } else if (payload.description.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Keep the description under ${MAX_DESCRIPTION_LENGTH} characters.`;
  }

  return errors;
}

export function getConfidenceTone(confidence: number | null): "low" | "medium" | "high" | "none" {
  if (confidence === null) {
    return "none";
  }

  if (confidence < 0.5) {
    return "low";
  }

  if (confidence <= 0.75) {
    return "medium";
  }

  return "high";
}

export function getConfidenceCopy(confidence: number | null): string {
  const tone = getConfidenceTone(confidence);

  if (tone === "high") {
    return "High confidence - AI is certain about this category.";
  }

  if (tone === "medium") {
    return "Medium confidence - AI found a likely match.";
  }

  if (tone === "low") {
    return "Low confidence - this ticket may need manual categorization.";
  }

  return "No confidence score is available yet.";
}

export function normalizeStatus(value: string | null): TicketStatus | "ALL" {
  return value === "OPEN" || value === "RESOLVED" ? value : "ALL";
}

export function normalizeCategory(value: string | null): TicketCategory | "ALL" {
  return value === "PAYMENT" ||
    value === "LOGIN" ||
    value === "BUG" ||
    value === "OTHER" ||
    value === "PROCESSING"
    ? value
    : "ALL";
}

export function sortTickets(tickets: Ticket[], order: "newest" | "oldest"): Ticket[] {
  const copy = [...tickets];

  copy.sort((left, right) => {
    const leftTime = new Date(left.created_at).getTime();
    const rightTime = new Date(right.created_at).getTime();
    return order === "newest" ? rightTime - leftTime : leftTime - rightTime;
  });

  return copy;
}
