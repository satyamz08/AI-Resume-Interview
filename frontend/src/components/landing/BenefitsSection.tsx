const stats = [
  { value: "8+", label: "resume dimensions scored, from formatting to recruiter appeal" },
  { value: "4", label: "interview question types rehearsed, each with an ideal answer" },
  { value: "1", label: "conversation that remembers your resume across every feature" },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="border-t border-line py-20 dark:border-line-dark">
      <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-3xl font-medium text-ink dark:text-paper">
            Built to catch what a quick read misses.
          </h2>
          <p className="mt-4 text-ink-soft dark:text-paper/70">
            Most resume tools give you a generic score and stop there. This one explains every number — which
            category it came from, why it landed there, and what to change to move it. The same context carries
            into your cover letters and interview prep, so nothing you fix has to be re-explained.
          </p>
        </div>

        <dl className="grid gap-6 sm:grid-cols-3 md:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-card border-l-2 border-suggestion bg-suggestion-bg px-5 py-4 dark:border-suggestion dark:bg-surface-dark-soft"
            >
              <dt className="font-display text-3xl text-ink dark:text-paper">{stat.value}</dt>
              <dd className="mt-1.5 text-sm text-ink-soft dark:text-paper/70">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
