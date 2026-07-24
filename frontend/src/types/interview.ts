export type InterviewQuestionCategory = "hr" | "technical" | "behavioral" | "situational";

export interface InterviewQuestion {
  question: string;
  ideal_answer: string;
  improvement_tip: string;
  category: InterviewQuestionCategory;
}

export interface InterviewSession {
  id: string;
  target_role: string;
  questions: InterviewQuestion[];
  created_at: string;
}

export interface InterviewRequest {
  target_role: string;
  experience_level: "entry" | "mid" | "senior";
  focus_areas?: string;
}
