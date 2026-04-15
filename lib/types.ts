export type TicketStatus = "OPEN" | "RESOLVED";

export type TicketCategory =
  | "PAYMENT"
  | "LOGIN"
  | "BUG"
  | "OTHER"
  | "PROCESSING";

export interface Ticket {
  id: string;
  name: string;
  email: string;
  description: string;
  category: TicketCategory;
  ai_reply: string | null;
  confidence: number | null;
  status: TicketStatus;
  created_at: string;
}

export interface CreateTicketPayload {
  name: string;
  email: string;
  description: string;
}

export interface AIResult {
  category: TicketCategory;
  reply: string;
  confidence: number;
}

export interface ApiError {
  error: string;
  code: string;
}

export interface TicketFilters {
  status?: TicketStatus;
  category?: Exclude<TicketCategory, "PROCESSING"> | "PROCESSING";
}
