import { Badge } from "@/components/ui/badge";
import { STATUS_LABELS } from "@/lib/constants";
import type { TicketStatus } from "@/lib/types";

const styles: Record<TicketStatus, string> = {
  OPEN: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]",
  RESOLVED: "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <Badge className={styles[status]}>{STATUS_LABELS[status]}</Badge>;
}
