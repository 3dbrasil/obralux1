import { Skeleton } from "@/components/ui/skeleton";
import { GlassCard } from "@/components/page-shell";

export function KpiSkeleton() {
  return (
    <GlassCard className="space-y-3">
      <div className="flex justify-between items-center">
        <Skeleton className="h-3 w-24 rounded-md" />
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>
      <Skeleton className="h-9 w-32 rounded-lg" />
      <Skeleton className="h-3 w-20 rounded-md" />
      <Skeleton className="h-1.5 w-full rounded-full" />
    </GlassCard>
  );
}

export function ChartSkeleton() {
  return (
    <GlassCard className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="h-3 w-20 rounded-md" />
          <Skeleton className="h-6 w-40 rounded-lg" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
    </GlassCard>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center pb-2">
        <Skeleton className="h-8 w-48 rounded-xl" />
        <Skeleton className="h-8 w-24 rounded-xl" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between p-3 border border-border/40 rounded-xl bg-muted/10 gap-4"
        >
          <Skeleton className="h-4 w-1/4 rounded-md" />
          <Skeleton className="h-4 w-1/6 rounded-md" />
          <Skeleton className="h-4 w-1/5 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}
