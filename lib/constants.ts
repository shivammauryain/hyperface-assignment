import type { TicketCategory, TicketStatus } from "@/lib/types";

export const APP_NAME = "Hyperface AI Support";

export const ROUTES = {
  home: "/",
  submit: "/submit",
  tickets: "/tickets",
} as const;

export const COPY = {
  appDescription:
    "An AI-powered support ticketing system that triages issues, drafts empathetic replies, and helps teams resolve customer queries faster.",
  heroTitle: "Support, made smarter.",
  heroSubtitle:
    "Turn every incoming query into a structured ticket with AI triage, suggested replies, and a dashboard built for fast follow-up.",
  submitTitle: "Submit a support ticket",
  submitSubtitle:
    "Share the essentials and Smart Support AI will classify the issue while your team reviews the query.",
  ticketsTitle: "Support Tickets",
  ticketsEmptyTitle: "No tickets yet",
  ticketsEmptyDescription:
    "Your support inbox is empty right now. Submit a ticket to see AI triage, confidence scoring, and response drafting in action.",
  footerLabel: "Built with Next.js + Gemini AI",
  successEstimate: "Estimated first response time: under 2 business hours.",
  fallbackReply:
    "Thank you for reaching out. A member of our support team will review your ticket shortly and get back to you soon.",
  ticketNotFound: "Ticket not found",
} as const;

export const STATUS_OPTIONS: Array<TicketStatus | "ALL"> = [
  "ALL",
  "OPEN",
  "RESOLVED",
];

export const CATEGORY_OPTIONS: Array<TicketCategory | "ALL"> = [
  "ALL",
  "PROCESSING",
  "PAYMENT",
  "LOGIN",
  "BUG",
  "OTHER",
];

export const CATEGORY_LABELS: Record<TicketCategory, string> = {
  PAYMENT: "Payment",
  LOGIN: "Login",
  BUG: "Bug",
  OTHER: "Other",
  PROCESSING: "Processing",
};

export const STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN: "Open",
  RESOLVED: "Resolved",
};

export const MAX_DESCRIPTION_LENGTH = 1000;

export const FEATURE_ITEMS = [
  {
    key: "triage",
    title: "Instant AI Triage",
    description:
      "New issues are categorized in seconds so your team can see what needs attention first.",
  },
  {
    key: "reply",
    title: "Smart Replies",
    description:
      "Each ticket arrives with a polished suggested response your team can edit or send onward.",
  },
  {
    key: "resolve",
    title: "One-click Resolve",
    description:
      "Update status immediately and keep the dashboard focused on what still needs a human touch.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Capture the issue",
    description:
      "Customers submit a concise support query with just the details your team needs.",
  },
  {
    number: "02",
    title: "Let AI analyze it",
    description:
      "Gemini categorizes the ticket, drafts a reply, and assigns a confidence score.",
  },
  {
    number: "03",
    title: "Resolve with context",
    description:
      "Agents review the recommendation, refine the response, and update status instantly.",
  },
] as const;
