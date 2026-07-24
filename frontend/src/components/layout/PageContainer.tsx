import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function PageContainer({ title, description, action, children, className }: PageContainerProps) {
  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink dark:text-paper md:text-3xl">{title}</h1>
          {description && <p className="mt-1.5 max-w-2xl text-sm text-ink-soft dark:text-paper/70">{description}</p>}
        </div>
        {action}
      </div>
      <div className={cn(className)}>{children}</div>
    </div>
  );
}
