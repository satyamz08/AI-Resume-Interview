import { api } from "@/lib/axios";
import type { SkillGapReport, SkillGapRequest } from "@/types/skills";

export const skillsApi = {
  analyze: (payload: SkillGapRequest) => api.post<SkillGapReport>("/skills", payload),
};
