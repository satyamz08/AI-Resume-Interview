import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, UploadCloud, X } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { ErrorState } from "@/components/common/ErrorState";
import { resumeApi } from "@/lib/api/resumeApi";
import { extractErrorMessage } from "@/lib/axios";

const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];
const MAX_SIZE_MB = 5;

export function ResumeUploadPage() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const validateAndSetFile = useCallback((selected: File) => {
    const extension = `.${selected.name.split(".").pop()?.toLowerCase()}`;
    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      setError(`Unsupported file type. Please upload a ${ACCEPTED_EXTENSIONS.join(" or ")} file.`);
      return;
    }
    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File is too large. Max size is ${MAX_SIZE_MB}MB.`);
      return;
    }
    setError(null);
    setFile(selected);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) validateAndSetFile(dropped);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError(null);
    try {
      const { data } = await resumeApi.upload(file);
      navigate(`/resume/analysis/${data.id}`);
    } catch (err) {
      setError(extractErrorMessage(err, "Upload failed. Please try again."));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <PageContainer
      title="Upload your resume"
      description="PDF or DOCX, up to 5MB. We'll extract the text and run the full analysis next."
      className="max-w-2xl"
    >
      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-card border-2 border-dashed px-6 py-16 text-center transition ${
            isDragging
              ? "border-brand bg-brand-light dark:bg-line-dark"
              : "border-line hover:border-brand dark:border-line-dark"
          }`}
        >
          <UploadCloud className="mb-4 text-ink-faint" size={32} strokeWidth={1.5} />
          <p className="font-medium text-ink dark:text-paper">Drag and drop your resume here</p>
          <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">or click to browse — .pdf, .docx</p>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx"
            className="hidden"
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) validateAndSetFile(selected);
            }}
          />
        </div>
      ) : (
        <div className="rounded-card border border-line bg-white p-6 shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand dark:bg-line-dark dark:text-paper">
                <FileText size={18} />
              </span>
              <div>
                <p className="text-sm font-medium text-ink dark:text-paper">{file.name}</p>
                <p className="text-xs text-ink-faint">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            </div>
            <button
              onClick={() => setFile(null)}
              aria-label="Remove file"
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-faint hover:bg-paper-soft dark:hover:bg-line-dark"
            >
              <X size={16} />
            </button>
          </div>

          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="mt-6 w-full rounded-chip bg-brand py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover disabled:opacity-60"
          >
            {isUploading ? "Uploading…" : "Upload and analyze"}
          </button>
        </div>
      )}

      {error && <ErrorState message={error} className="mt-6" onRetry={() => setError(null)} />}
    </PageContainer>
  );
}
