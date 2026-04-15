"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { COPY, MAX_DESCRIPTION_LENGTH, ROUTES } from "@/lib/constants";
import type { CreateTicketPayload } from "@/lib/types";
import { validateCreateTicketPayload } from "@/lib/utils";

type FormState = CreateTicketPayload;

interface SuccessState {
  ticketId: string;
  status: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  description: "",
};

const primaryLinkClassName =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm";

const secondaryLinkClassName =
  "inline-flex h-11 items-center justify-center rounded-lg border border-[#E8E8E6] bg-white px-5 text-sm font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAFAF9]";

export function TicketForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SuccessState | null>(null);
  const [submissionError, setSubmissionError] = useState("");

  const characterCount = useMemo(() => form.description.length, [form.description]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateCreateTicketPayload(form);
    setErrors(validationErrors);
    setSubmissionError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as
        | { ticketId: string; status: string }
        | { error: string };

      if (!response.ok || !("ticketId" in payload)) {
        setSubmissionError(
          "We couldn't submit your ticket right now. Please review your details and try again.",
        );
        return;
      }

      setSuccess({ ticketId: payload.ticketId, status: payload.status });
      setForm(initialFormState);
      setErrors({});
    } catch (error) {
      console.error("Ticket submission failed", error);
      setSubmissionError(
        "A network error interrupted the request. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (success) {
    return (
      <Card className="p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0FDF4] text-[#15803D]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-[#0A0A0A]">Ticket submitted successfully</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
          Your request has been created and is now in the queue for AI triage and team review.
        </p>
        <div className="mt-8 rounded-xl border border-[#E8E8E6] bg-[#FAFAF9] p-5">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B7280]">Ticket ID</p>
          <p className="mt-2 font-mono text-sm text-[#0A0A0A]">{success.ticketId}</p>
          <p className="mt-4 text-sm text-[#6B7280]">{COPY.successEstimate}</p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`${ROUTES.tickets}/${success.ticketId}`} className={primaryLinkClassName}>
            View ticket
          </Link>
          <Link href={ROUTES.submit} className={secondaryLinkClassName}>
            Submit another
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8">
      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-[#0A0A0A]">
            Name
          </label>
          <Input
            id="name"
            aria-label="Your name"
            aria-describedby={errors.name ? "name-error" : undefined}
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Priya Sharma"
          />
          {errors.name ? (
            <p id="name-error" className="text-sm text-[#DC2626]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-[#0A0A0A]">
            Email
          </label>
          <Input
            id="email"
            type="email"
            aria-label="Your email"
            aria-describedby={errors.email ? "email-error" : undefined}
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            placeholder="priya.sharma@acme.in"
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-[#DC2626]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="description" className="text-sm font-medium text-[#0A0A0A]">
              Issue description
            </label>
            <span className="text-xs text-[#6B7280]">
              {characterCount}/{MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
          <Textarea
            id="description"
            rows={5}
            maxLength={MAX_DESCRIPTION_LENGTH}
            aria-label="Issue description"
            aria-describedby={errors.description ? "description-error" : "description-help"}
            value={form.description}
            onChange={(event) =>
              setForm((current) => ({ ...current, description: event.target.value }))
            }
            placeholder="Describe what happened, what you expected, and share any relevant order ID, UPI reference, or account details."
          />
          <p id="description-help" className="text-xs text-[#6B7280]">
            Include just enough detail for support to understand the issue quickly.
          </p>
          {errors.description ? (
            <p id="description-error" className="text-sm text-[#DC2626]">
              {errors.description}
            </p>
          ) : null}
        </div>

        {submissionError ? (
          <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
            {submissionError}
          </div>
        ) : null}

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {isSubmitting ? "Submitting..." : "Submit ticket"}
        </Button>
      </form>
    </Card>
  );
}
