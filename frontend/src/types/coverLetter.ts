export type CoverLetterTone = "professional" | "friendly" | "confident" | "concise";

export interface CoverLetterRequest {
  company_name: string;
  job_title: string;
  job_description: string;
  tone: CoverLetterTone;
}

export interface CoverLetter {
  id: string;
  company_name: string;
  job_title: string;
  tone: CoverLetterTone;
  content: string;
  created_at: string;
}
