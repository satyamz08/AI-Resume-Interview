import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  lines?: number;
}

export function LoadingSkeleton({ className, lines = 3 }: LoadingSkeletonProps) {
  return (
    <div className={cn("space-y-3", className)} role="status" aria-label="Loading">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 animate-pulse rounded bg-line dark:bg-line-dark"
          style={{ width: `${100 - i * 12}%` }}
        />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
      <div className="mb-4 h-5 w-1/3 animate-pulse rounded bg-line dark:bg-line-dark" />
      <LoadingSkeleton lines={4} />
    </div>
  );
}
