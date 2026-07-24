import { api } from "@/lib/axios";
import type { ATSReview, Resume, ResumeAnalysis } from "@/types/resume";

export const resumeApi = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post<Resume>("/resume/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  analyze: (resumeId: string) => api.post<ResumeAnalysis>("/resume/analyze", { resume_id: resumeId }),
  ats: (resumeId: string) => api.post<ATSReview>("/resume/ats", { resume_id: resumeId }),
};
