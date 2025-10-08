export type JobType = 'full-time' | 'part-time' | 'remote';

export interface Salary {
  min: number;
  max: number;
  currency: string;
}

export interface Job {
  id: string;
  company: string;
  title: string;
  description?: string;
  requirements?: string[];
  benefits?: string[];
  location: string;
  type: string;
  level?: string;
  salary?: Salary;
  skills?: string[];
  applications_count?: number;
  visibility?: boolean;
  active?: boolean;
  deadline?: string;
  created_at?: string;
  updated_at?: string;
  company_logo?: string; // image url
}
export interface Application {
  id: string;
  job_id: string;
  applicant_name: string;
  applicant_email: string;
  cover_letter?: string;
  resume_path: string;
  applied_at?: string;
}

