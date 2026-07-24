import { AlertTriangle, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ message, onRetry, className }: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border border-weakness/30 bg-weakness-bg px-6 py-10 text-center dark:border-weakness/40 dark:bg-weakness/10",
        className
      )}
      role="alert"
    >
      <AlertTriangle className="text-weakness" size={22} strokeWidth={1.75} />
      <p className="max-w-sm text-sm text-ink dark:text-paper">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-1 inline-flex items-center gap-1.5 rounded-chip border border-line bg-white px-4 py-1.5 text-sm font-medium text-ink transition hover:bg-paper-soft dark:border-line-dark dark:bg-surface-dark dark:text-paper"
        >
          <RotateCw size={14} />
          Try again
        </button>
      )}
    </div>
  );
}
