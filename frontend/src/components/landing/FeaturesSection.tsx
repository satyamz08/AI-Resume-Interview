import { ScanSearch, MessagesSquare, Send, FileEdit, Target, Gauge } from "lucide-react";

const stages = [
  {
    label: "Analyze",
    description: "Understand exactly where your resume stands today.",
    features: [
      {
        icon: FileEdit,
        title: "Line-by-line resume review",
        body: "Strengths, weaknesses, grammar, and formatting — flagged the way a recruiter would mark it up.",
      },
      {
        icon: Gauge,
        title: "ATS compatibility score",
        body: "A category-by-category breakdown of formatting, keywords, and experience — with the reasoning shown, not just a number.",
      },
    ],
  },
  {
    label: "Prepare",
    description: "Close the gaps before you ever apply.",
    features: [
      {
        icon: Target,
        title: "Skill gap analysis",
        body: "See the skills a role expects that your resume doesn't show yet, plus a roadmap to close each one.",
      },
      {
        icon: MessagesSquare,
        title: "Interview rehearsal",
        body: "HR, technical, behavioral, and situational questions with ideal answers and specific ways to improve yours.",
      },
    ],
  },
  {
    label: "Apply",
    description: "Turn the analysis into what you actually send.",
    features: [
      {
        icon: Send,
        title: "Cover letter generator",
        body: "Drop in the company and role — get a letter in your chosen tone, ready to copy or download.",
      },
      {
        icon: ScanSearch,
        title: "Career chat",
        body: "Ask follow-up questions about any result in a running conversation that remembers your resume's context.",
      },
    ],
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-line py-20 dark:border-line-dark">
      <div className="container-page">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-medium text-ink dark:text-paper">
            One pass through your resume, three things fixed.
          </h2>
          <p className="mt-3 text-ink-soft dark:text-paper/70">
            Each stage below is a real step in applying for a job — the product follows the same order.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {stages.map((stage, i) => (
            <div key={stage.label} className="grid gap-8 md:grid-cols-[200px_1fr]">
              <div className="flex items-start gap-3 md:flex-col md:items-start md:gap-1">
                <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl text-ink dark:text-paper">{stage.label}</h3>
                  <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">{stage.description}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {stage.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="group rounded-card border border-line bg-white p-6 shadow-card transition hover:shadow-card-hover dark:border-line-dark dark:bg-surface-dark-soft"
                  >
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-brand dark:bg-line-dark dark:text-paper">
                      <feature.icon size={18} strokeWidth={1.75} />
                    </div>
                    <h4 className="font-medium text-ink dark:text-paper">{feature.title}</h4>
                    <p className="mt-1.5 text-sm text-ink-soft dark:text-paper/70">{feature.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
