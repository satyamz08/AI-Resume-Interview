import { api } from "@/lib/axios";
import type { InterviewRequest, InterviewSession } from "@/types/interview";

export const interviewApi = {
  generate: (payload: InterviewRequest) => api.post<InterviewSession>("/interview", payload),
};
