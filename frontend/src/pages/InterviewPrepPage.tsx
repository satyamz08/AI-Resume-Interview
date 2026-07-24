import { useState } from "react";
import { useForm } from "react-hook-form";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CardSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { interviewApi } from "@/lib/api/interviewApi";
import { extractErrorMessage } from "@/lib/axios";
import { cn } from "@/lib/utils";
import type { InterviewQuestionCategory, InterviewRequest, InterviewSession } from "@/types/interview";

const CATEGORIES: { value: InterviewQuestionCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "hr", label: "HR" },
  { value: "technical", label: "Technical" },
  { value: "behavioral", label: "Behavioral" },
  { value: "situational", label: "Situational" },
];

export function InterviewPrepPage() {
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [activeCategory, setActiveCategory] = useState<InterviewQuestionCategory | "all">("all");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const { register, handleSubmit } = useForm<InterviewRequest>({
    defaultValues: { experience_level: "mid" },
  });

  const onSubmit = handleSubmit(async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data: result } = await interviewApi.generate(data);
      setSession(result);
    } catch (err) {
      setError(extractErrorMessage(err, "Couldn't generate interview questions."));
    } finally {
      setIsLoading(false);
    }
  });

  const filteredQuestions =
    session?.questions.filter((q) => activeCategory === "all" || q.category === activeCategory) ?? [];

  return (
    <PageContainer
      title="Interview preparation"
      description="Generate role-specific questions with ideal answers and ways to improve yours."
      className="max-w-3xl"
    >
      <form onSubmit={onSubmit} className="mb-8 grid gap-4 rounded-card border border-line bg-white p-6 shadow-card sm:grid-cols-3 dark:border-line-dark dark:bg-surface-dark-soft">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Target role</label>
          <input
            {...register("target_role", { required: true })}
            placeholder="e.g. Backend Engineer"
            className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Experience</label>
          <select
            {...register("experience_level")}
            className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
          >
            <option value="entry">Entry</option>
            <option value="mid">Mid</option>
            <option value="senior">Senior</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="sm:col-span-3 rounded-chip bg-brand py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover disabled:opacity-60"
        >
          {isLoading ? "Generating questions…" : "Generate questions"}
        </button>
      </form>

      {isLoading && (
        <div className="space-y-4">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      )}

      {!isLoading && error && <ErrorState message={error} onRetry={onSubmit} />}

      {!isLoading && !error && !session && (
        <EmptyState
          icon={MessagesSquare}
          title="No questions yet"
          description="Enter a target role above to generate your first set of interview questions."
        />
      )}

      {!isLoading && session && (
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "rounded-chip px-3.5 py-1.5 text-sm font-medium transition",
                  activeCategory === cat.value
                    ? "bg-brand text-paper"
                    : "border border-line text-ink-soft hover:border-ink dark:border-line-dark dark:text-paper/70"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((q, i) => (
              <div key={i} className="rounded-card border border-line bg-white shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
                <button
                  onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-ink dark:text-paper">{q.question}</span>
                  <ChevronDown
                    size={16}
                    className={cn("flex-shrink-0 text-ink-faint transition", expandedIndex === i && "rotate-180")}
                  />
                </button>
                {expandedIndex === i && (
                  <div className="space-y-3 border-t border-line px-5 py-4 dark:border-line-dark">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-strength">Ideal answer</p>
                      <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">{q.ideal_answer}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-suggestion">Improvement tip</p>
                      <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">{q.improvement_tip}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
