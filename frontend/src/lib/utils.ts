import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function scoreColor(score: number): "strength" | "suggestion" | "weakness" {
  if (score >= 80) return "strength";
  if (score >= 55) return "suggestion";
  return "weakness";
}
