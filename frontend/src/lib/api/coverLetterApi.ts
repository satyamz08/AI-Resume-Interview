import { api } from "@/lib/axios";
import type { CoverLetter, CoverLetterRequest } from "@/types/coverLetter";

export const coverLetterApi = {
  generate: (payload: CoverLetterRequest) => api.post<CoverLetter>("/cover-letter", payload),
};
