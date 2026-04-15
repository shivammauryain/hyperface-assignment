import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton({
  variant = "list",
}: {
  variant?: "list" | "detail" | "form";
}) {
  if (variant === "detail") {
    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <div className="space-y-6">
          <Card className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-24 w-full" />
          </Card>
          <Card className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-20 w-full" />
            <div className="flex gap-3">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card className="space-y-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-10 w-full" />
          </Card>
          <Card className="space-y-4">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-full" />
          </Card>
        </div>
      </div>
    );
  }

  if (variant === "form") {
    return (
      <Card className="space-y-5 p-8">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-11 w-40" />
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card
          key={`ticket-skeleton-${index}`}
          className="grid gap-4 p-6 md:grid-cols-[200px_minmax(0,1fr)_180px]"
        >
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-20" />
          </div>
        </Card>
      ))}
    </div>
  );
}
