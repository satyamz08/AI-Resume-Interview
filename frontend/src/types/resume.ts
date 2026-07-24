export interface Resume {
  id: string;
  filename: string;
  created_at: string;
}

export interface ResumeAnalysis {
  id: string;
  resume_id: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  formatting_suggestions: string[];
  keyword_suggestions: string[];
  recruiter_tips: string[];
  created_at: string;
}

export interface ATSCategoryScore {
  category: string;
  score: number;
  explanation: string;
}

export interface ATSReview {
  id: string;
  resume_id: string;
  overall_score: number;
  breakdown: ATSCategoryScore[];
  created_at: string;
}
