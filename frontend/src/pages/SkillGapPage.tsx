import { useState } from "react";
import { useForm } from "react-hook-form";
import { Target, CheckCircle2, XCircle } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CardSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { skillsApi } from "@/lib/api/skillsApi";
import { extractErrorMessage } from "@/lib/axios";
import type { SkillGapReport, SkillGapRequest } from "@/types/skills";

export function SkillGapPage() {
  const [report, setReport] = useState<SkillGapReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, getValues } = useForm<SkillGapRequest>();

  const runAnalysis = async (payload: SkillGapRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await skillsApi.analyze(payload);
      setReport(data);
    } catch (err) {
      setError(extractErrorMessage(err, "Couldn't generate the skill gap report."));
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = handleSubmit(runAnalysis);

  return (
    <PageContainer
      title="Skill gap analysis"
      description="See what a target role expects that your resume doesn't show yet — and a roadmap to close it."
      className="max-w-3xl"
    >
      <form onSubmit={onSubmit} className="mb-8 flex flex-col gap-3 rounded-card border border-line bg-white p-6 shadow-card sm:flex-row dark:border-line-dark dark:bg-surface-dark-soft">
        <input
          {...register("target_role", { required: true })}
          placeholder="Target role, e.g. Data Analyst"
          className="flex-1 rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-chip bg-brand px-6 py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover disabled:opacity-60"
        >
          {isLoading ? "Analyzing…" : "Analyze"}
        </button>
      </form>

      {isLoading && (
        <div className="space-y-4">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      )}

      {!isLoading && error && <ErrorState message={error} onRetry={() => runAnalysis(getValues())} />}

      {!isLoading && !error && !report && (
        <EmptyState
          icon={Target}
          title="No report yet"
          description="Enter a target role above to see your current fit and what to build toward it."
        />
      )}

      {!isLoading && report && (
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <SkillListCard title="Current skills" icon={CheckCircle2} tone="strength" skills={report.current_skills} />
            <SkillListCard title="Missing skills" icon={XCircle} tone="weakness" skills={report.missing_skills} />
          </div>

          <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
            <h3 className="mb-4 font-display text-lg text-ink dark:text-paper">Learning roadmap</h3>
            <ol className="relative space-y-6 border-l border-line pl-6 dark:border-line-dark">
              {report.learning_roadmap.map((step, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[29px] flex h-4 w-4 items-center justify-center rounded-full bg-brand" />
                  <p className="text-sm font-medium text-ink dark:text-paper">{step.step}</p>
                  <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <TagCard title="Recommended technologies" tags={report.recommended_technologies} />
            <TagCard title="Certifications to consider" tags={report.certifications} />
          </div>

          <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
            <h3 className="mb-3 font-display text-lg text-ink dark:text-paper">Projects to build</h3>
            <ul className="space-y-2">
              {report.projects_to_build.map((project, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-soft dark:text-paper/70">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-ink-faint" />
                  {project}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border-l-2 border-suggestion bg-suggestion-bg p-6 dark:bg-surface-dark-soft">
            <h3 className="mb-2 font-display text-lg text-ink dark:text-paper">Career advice</h3>
            <p className="text-sm text-ink-soft dark:text-paper/70">{report.career_advice}</p>
          </div>
        </div>
      )}
    </PageContainer>
  );
}

function SkillListCard({
  title,
  icon: Icon,
  tone,
  skills,
}: {
  title: string;
  icon: typeof CheckCircle2;
  tone: "strength" | "weakness";
  skills: string[];
}) {
  const badgeClass = tone === "strength" ? "bg-strength-bg text-strength" : "bg-weakness-bg text-weakness";
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
      <div className="mb-4 flex items-center gap-2.5">
        <span className={`flex h-8 w-8 items-center justify-center rounded-full ${badgeClass}`}>
          <Icon size={16} />
        </span>
        <h3 className="font-medium text-ink dark:text-paper">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-chip border border-line px-3 py-1 text-xs text-ink-soft dark:border-line-dark dark:text-paper/70"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function TagCard({ title, tags }: { title: string; tags: string[] }) {
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
      <h3 className="mb-4 font-medium text-ink dark:text-paper">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-chip bg-brand-light px-3 py-1 text-xs font-medium text-brand dark:bg-line-dark dark:text-paper">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
