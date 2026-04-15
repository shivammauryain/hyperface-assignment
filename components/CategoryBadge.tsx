import { Badge } from "@/components/ui/badge";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { TicketCategory } from "@/lib/types";

const styles: Record<TicketCategory, string> = {
  PROCESSING: "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]",
  PAYMENT: "border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]",
  LOGIN: "border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]",
  BUG: "border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]",
  OTHER: "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]",
};

export function CategoryBadge({ category }: { category: TicketCategory }) {
  return <Badge className={styles[category]}>{CATEGORY_LABELS[category]}</Badge>;
}
