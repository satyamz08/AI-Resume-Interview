export interface SkillGapReport {
  id: string;
  target_role: string;
  current_skills: string[];
  missing_skills: string[];
  recommended_technologies: string[];
  learning_roadmap: { step: string; description: string }[];
  certifications: string[];
  projects_to_build: string[];
  career_advice: string;
  created_at: string;
}

export interface SkillGapRequest {
  target_role: string;
  resume_id?: string;
}
