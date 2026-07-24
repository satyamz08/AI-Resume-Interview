import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, AlertTriangle, Lightbulb, Sparkles } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CardSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";
import { resumeApi } from "@/lib/api/resumeApi";
import { extractErrorMessage } from "@/lib/axios";
import { scoreColor, cn } from "@/lib/utils";
import type { ATSReview, ResumeAnalysis } from "@/types/resume";

export function ResumeAnalysisPage() {
  const { resumeId } = useParams<{ resumeId: string }>();
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [ats, setAts] = useState<ATSReview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = async () => {
    if (!resumeId) return;
    setIsLoading(true);
    setError(null);
    try {
      const [analysisRes, atsRes] = await Promise.all([
        resumeApi.analyze(resumeId),
        resumeApi.ats(resumeId),
      ]);
      setAnalysis(analysisRes.data);
      setAts(atsRes.data);
    } catch (err) {
      setError(extractErrorMessage(err, "Couldn't generate your analysis. Please try again."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeId]);

  return (
    <PageContainer
      title="Resume analysis"
      description="A line-by-line read of your resume, plus an estimated ATS compatibility score."
    >
      {isLoading && (
        <div className="grid gap-6 lg:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      )}

      {!isLoading && error && <ErrorState message={error} onRetry={runAnalysis} />}

      {!isLoading && !error && analysis && ats && (
        <div className="space-y-10">
          <ATSScoreCard ats={ats} />

          <div className="grid gap-6 lg:grid-cols-2">
            <ListCard
              title="Strengths"
              icon={CheckCircle2}
              tone="strength"
              items={analysis.strengths}
            />
            <ListCard
              title="Weaknesses"
              icon={AlertTriangle}
              tone="weakness"
              items={analysis.weaknesses}
            />
            <ListCard
              title="Improvement suggestions"
              icon={Lightbulb}
              tone="suggestion"
              items={analysis.suggestions}
            />
            <ListCard
              title="Recruiter tips"
              icon={Sparkles}
              tone="brand"
              items={analysis.recruiter_tips}
            />
          </div>

          <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
            <h3 className="font-display text-lg text-ink dark:text-paper">Professional summary</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-paper/70">{analysis.summary}</p>
          </div>
        </div>
      )}
    </PageContainer>
  );
}

// Tailwind's JIT scanner needs literal class names, so score/tone -> class
// mappings are declared as static lookup tables rather than built with
// template strings (`bg-${tone}-bg` would be invisible to the scanner).
const BADGE_CLASSES: Record<"strength" | "suggestion" | "weakness", string> = {
  strength: "bg-strength-bg text-strength",
  suggestion: "bg-suggestion-bg text-suggestion",
  weakness: "bg-weakness-bg text-weakness",
};

const BAR_CLASSES: Record<"strength" | "suggestion" | "weakness", string> = {
  strength: "bg-strength",
  suggestion: "bg-suggestion",
  weakness: "bg-weakness",
};

const ICON_BADGE_CLASSES: Record<"strength" | "weakness" | "suggestion" | "brand", string> = {
  strength: "bg-strength-bg text-strength",
  weakness: "bg-weakness-bg text-weakness",
  suggestion: "bg-suggestion-bg text-suggestion",
  brand: "bg-brand-light text-brand",
};

function ATSScoreCard({ ats }: { ats: ATSReview }) {
  const tone = scoreColor(ats.overall_score);
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-display text-lg text-ink dark:text-paper">ATS compatibility score</h3>
        <span className={cn("rounded-chip px-3 py-1 font-mono text-sm font-semibold", BADGE_CLASSES[tone])}>
          {ats.overall_score}%
        </span>
      </div>
      <div className="space-y-4">
        {ats.breakdown.map((category) => {
          const catTone = scoreColor(category.score);
          return (
            <div key={category.category}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-ink dark:text-paper">{category.category}</span>
                <span className="font-mono text-ink-soft dark:text-paper/70">{category.score}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-line dark:bg-line-dark">
                <div
                  className={cn("h-full rounded-full", BAR_CLASSES[catTone])}
                  style={{ width: `${category.score}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-ink-soft dark:text-paper/70">{category.explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ListCard({
  title,
  icon: Icon,
  tone,
  items,
}: {
  title: string;
  icon: typeof CheckCircle2;
  tone: "strength" | "weakness" | "suggestion" | "brand";
  items: string[];
}) {
  return (
    <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
      <div className="mb-4 flex items-center gap-2.5">
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", ICON_BADGE_CLASSES[tone])}>
          <Icon size={16} />
        </span>
        <h3 className="font-medium text-ink dark:text-paper">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-ink-soft dark:text-paper/70">
            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-ink-faint" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
