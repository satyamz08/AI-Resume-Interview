import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="container-page grid items-center gap-14 pb-20 pt-16 md:grid-cols-2 md:pb-28 md:pt-24">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 rounded-chip border border-line bg-white px-3 py-1 text-xs font-medium text-ink-soft dark:border-line-dark dark:bg-surface-dark-soft dark:text-paper/70">
          <span className="h-1.5 w-1.5 rounded-full bg-strength" />
          Powered by Gemini 2.5 Flash
        </p>

        <h1 className="font-display text-4xl font-medium leading-[1.1] text-ink dark:text-paper md:text-5xl">
          Your resume, marked up like a recruiter already read it.
        </h1>

        <p className="mt-5 max-w-md text-base text-ink-soft dark:text-paper/70 md:text-lg">
          Upload your resume and get a line-by-line review: what to keep, what to cut, and where your ATS score is
          quietly costing you interviews.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-chip bg-brand px-6 py-3 text-sm font-medium text-paper transition hover:bg-brand-hover"
          >
            Analyze my resume
            <ArrowRight size={16} />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-chip border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-ink dark:border-line-dark dark:text-paper"
          >
            See what it checks
          </a>
        </div>

        <p className="mt-6 text-xs text-ink-faint">No credit card. Your resume is never shared or sold.</p>
      </div>

      <AnnotatedResumeMockup />
    </section>
  );
}

function AnnotatedResumeMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="relative overflow-hidden rounded-card border border-line bg-white p-7 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
        {/* scan sweep */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan-line bg-gradient-to-b from-brand/15 to-transparent" />

        <div className="mb-5 flex items-center justify-between">
          <div className="h-3 w-28 rounded bg-ink/80 dark:bg-paper/80" />
          <span className="rounded-chip bg-strength-bg px-2.5 py-1 font-mono text-[11px] font-semibold text-strength">
            ATS 92%
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="h-2.5 w-full rounded bg-line dark:bg-line-dark" />
          <div className="h-2.5 w-11/12 rounded bg-line dark:bg-line-dark" />
          <div className="relative h-2.5 w-4/5 rounded bg-suggestion/40">
            <span className="absolute -right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-suggestion" />
          </div>

          <div className="pt-3" />

          <div className="h-2.5 w-full rounded bg-line dark:bg-line-dark" />
          <div className="relative h-2.5 w-10/12 rounded bg-strength/30">
            <span className="absolute -right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-strength" />
          </div>
          <div className="h-2.5 w-9/12 rounded bg-line dark:bg-line-dark" />

          <div className="pt-3" />

          <div className="relative h-2.5 w-full rounded bg-weakness/25">
            <span className="absolute -right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-weakness" />
          </div>
          <div className="h-2.5 w-8/12 rounded bg-line dark:bg-line-dark" />
        </div>
      </div>

      {/* margin annotation chips */}
      <div className="animate-pop-in absolute -right-4 top-10 rounded-chip bg-strength px-3 py-1 text-[11px] font-semibold text-white shadow-card [animation-delay:0.4s] [animation-fill-mode:backwards] md:-right-8">
        STRONG
      </div>
      <div className="animate-pop-in absolute -left-4 top-32 rounded-chip bg-suggestion px-3 py-1 text-[11px] font-semibold text-white shadow-card [animation-delay:0.8s] [animation-fill-mode:backwards] md:-left-10">
        ADD METRIC
      </div>
      <div className="animate-pop-in absolute -right-3 bottom-10 rounded-chip bg-weakness px-3 py-1 text-[11px] font-semibold text-white shadow-card [animation-delay:1.2s] [animation-fill-mode:backwards] md:-right-8">
        FIX THIS
      </div>
    </div>
  );
}
