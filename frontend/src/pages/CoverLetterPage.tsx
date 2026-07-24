import { useState } from "react";
import { useForm } from "react-hook-form";
import { Copy, Download, RotateCw, FileText } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { CardSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { coverLetterApi } from "@/lib/api/coverLetterApi";
import { extractErrorMessage } from "@/lib/axios";
import type { CoverLetter, CoverLetterRequest } from "@/types/coverLetter";

export function CoverLetterPage() {
  const [letter, setLetter] = useState<CoverLetter | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastPayload, setLastPayload] = useState<CoverLetterRequest | null>(null);

  const { register, handleSubmit, getValues } = useForm<CoverLetterRequest>({
    defaultValues: { tone: "professional" },
  });

  const generate = async (payload: CoverLetterRequest) => {
    setIsLoading(true);
    setError(null);
    setLastPayload(payload);
    try {
      const { data } = await coverLetterApi.generate(payload);
      setLetter(data);
    } catch (err) {
      setError(extractErrorMessage(err, "Couldn't generate the cover letter."));
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = handleSubmit(generate);
  const handleRegenerate = () => lastPayload && generate(lastPayload);
  const handleCopy = () => letter && navigator.clipboard.writeText(letter.content);
  const handleDownload = () => {
    if (!letter) return;
    const blob = new Blob([letter.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cover-letter-${letter.company_name.toLowerCase().replace(/\s+/g, "-")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PageContainer
      title="Cover letter generator"
      description="Give it the role and job description — get a letter ready to send."
      className="max-w-4xl"
    >
      <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
        <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Company name</label>
            <input
              {...register("company_name", { required: true })}
              className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Job title</label>
            <input
              {...register("job_title", { required: true })}
              className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Job description</label>
            <textarea
              {...register("job_description", { required: true })}
              rows={6}
              placeholder="Paste the job posting here…"
              className="w-full resize-none rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">Tone</label>
            <select
              {...register("tone")}
              className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-brand dark:border-line-dark dark:bg-surface-dark dark:text-paper"
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="confident">Confident</option>
              <option value="concise">Concise</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-chip bg-brand py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover disabled:opacity-60"
          >
            {isLoading ? "Writing…" : "Generate cover letter"}
          </button>
        </form>

        <div>
          {isLoading && <CardSkeleton />}
          {!isLoading && error && <ErrorState message={error} onRetry={() => generate(getValues())} />}
          {!isLoading && !error && !letter && (
            <EmptyState
              icon={FileText}
              title="Your letter will appear here"
              description="Fill in the form and generate — you'll be able to copy, download, or regenerate it."
            />
          )}
          {!isLoading && letter && (
            <div className="rounded-card border border-line bg-white shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
              <div className="flex items-center justify-between border-b border-line px-5 py-3 dark:border-line-dark">
                <p className="text-sm font-medium text-ink dark:text-paper">
                  {letter.job_title} · {letter.company_name}
                </p>
                <div className="flex gap-1.5">
                  <IconButton icon={Copy} label="Copy" onClick={handleCopy} />
                  <IconButton icon={Download} label="Download" onClick={handleDownload} />
                  <IconButton icon={RotateCw} label="Regenerate" onClick={handleRegenerate} />
                </div>
              </div>
              <div className="whitespace-pre-wrap px-6 py-6 text-sm leading-relaxed text-ink-soft dark:text-paper/70">
                {letter.content}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}

function IconButton({ icon: Icon, label, onClick }: { icon: typeof Copy; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-8 w-8 items-center justify-center rounded-full text-ink-faint transition hover:bg-paper-soft hover:text-ink dark:hover:bg-line-dark dark:hover:text-paper"
    >
      <Icon size={15} />
    </button>
  );
}
