export type UserType = 'job_seeker' | 'recruiter';
export type ApplicationStatus = 'applied' | 'shortlisted' | 'rejected' | 'accepted';
export type JobStatus = 'active' | 'paused' | 'closed';

export interface Profile {
  id: string;
  user_id: string;
  user_type: UserType;
  name: string;
  email: string;
  resume_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  recruiter_id: string;
  name: string;
  logo_url: string | null;
  website: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  company_id: string;
  title: string;
  description: string;
  location: string;
  job_type: string;
  salary_min: number | null;
  salary_max: number | null;
  requirements: string[] | null;
  status: JobStatus;
  created_at: string;
  updated_at: string;
  // Joined fields
  company?: Company;
}

export interface Application {
  id: string;
  job_id: string;
  applicant_id: string;
  resume_url: string | null;
  cover_letter: string | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
  // Joined fields
  job?: Job;
  applicant?: Profile;
}
