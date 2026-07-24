import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="border-t border-line py-20 dark:border-line-dark">
      <div className="container-page">
        <div className="flex flex-col items-center gap-6 rounded-card bg-ink px-8 py-16 text-center dark:bg-surface-dark-soft">
          <h2 className="max-w-lg font-display text-3xl font-medium text-paper md:text-4xl">
            Upload once. Leave with a resume, a cover letter, and answers ready.
          </h2>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-chip bg-paper px-7 py-3 text-sm font-medium text-ink transition hover:bg-white"
          >
            Get started free
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
