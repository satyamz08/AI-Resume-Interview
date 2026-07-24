import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <FileQuestion className="mb-4 text-ink-faint" size={40} strokeWidth={1.5} />
      <h1 className="font-display text-2xl font-medium text-ink dark:text-paper">Page not found</h1>
      <p className="mt-2 text-sm text-ink-soft dark:text-paper/70">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 rounded-chip bg-brand px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover"
      >
        Back to home
      </Link>
    </div>
  );
}
