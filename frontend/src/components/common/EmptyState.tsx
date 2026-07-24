import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed border-line px-6 py-16 text-center dark:border-line-dark",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand dark:bg-line-dark dark:text-paper">
        <Icon size={22} strokeWidth={1.75} />
      </div>
      <h3 className="font-display text-lg font-medium text-ink dark:text-paper">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-ink-soft dark:text-paper/70">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
