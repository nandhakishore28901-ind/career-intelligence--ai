import { JobListing, StudentProfile, SkillGapItem, PerformanceStats, ResumeAnalysisResult } from "../types";

const BASE_URL = ""; // Relative paths will hit our Express server

export async function fetchStudentProfile(): Promise<StudentProfile> {
  const res = await fetch(`${BASE_URL}/api/student-profile`);
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

export async function updateStudentProfile(profileData: {
  skills?: string[];
  expectedSalary?: string;
  resumeScore?: number;
}): Promise<{ status: string; profile: StudentProfile }> {
  const res = await fetch(`${BASE_URL}/api/update-profile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profileData),
  });
  if (!res.ok) throw new Error("Failed to update profile");
  return res.json();
}

export async function fetchJobs(filters: {
  remote?: string;
  experience?: string;
  search?: string;
  minMatch?: number;
  limit?: number;
} = {}): Promise<JobListing[]> {
  const params = new URLSearchParams();
  if (filters.remote !== undefined) params.append("remote", filters.remote);
  if (filters.experience) params.append("experience", filters.experience);
  if (filters.search) params.append("search", filters.search);
  if (filters.minMatch !== undefined) params.append("minMatch", filters.minMatch.toString());
  if (filters.limit !== undefined) params.append("limit", filters.limit.toString());

  const res = await fetch(`${BASE_URL}/api/jobs?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

export async function fetchPerformanceStats(): Promise<PerformanceStats & { pipelineStages: any[], metadata: any }> {
  const res = await fetch(`${BASE_URL}/api/performance-stats`);
  if (!res.ok) throw new Error("Failed to fetch performance stats");
  return res.json();
}

export async function chatWithAI(messages: { role: string; text: string }[], userProfile?: any): Promise<{ text: string; isSimulated: boolean }> {
  const res = await fetch(`${BASE_URL}/api/gemini/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, userProfile }),
  });
  if (!res.ok) throw new Error("Failed to communicate with career AI");
  return res.json();
}

export async function analyzeResume(resumeText: string): Promise<ResumeAnalysisResult & { isSimulated?: boolean }> {
  const res = await fetch(`${BASE_URL}/api/gemini/analyze-resume`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resumeText }),
  });
  if (!res.ok) throw new Error("Failed to analyze resume");
  return res.json();
}

export async function analyzeSkillGap(targetRole: string, currentSkills: string[]): Promise<{
  gapSummary: string;
  requiredLevel: number;
  skillGaps: SkillGapItem[];
  isSimulated?: boolean;
}> {
  const res = await fetch(`${BASE_URL}/api/gemini/skill-gap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ targetRole, currentSkills }),
  });
  if (!res.ok) throw new Error("Failed to compute skill gap");
  return res.json();
}

// Admin API calls
export async function fetchAdminUsers(): Promise<StudentProfile[]> {
  const res = await fetch(`${BASE_URL}/api/admin/users`);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function addAdminJob(jobData: Partial<JobListing>): Promise<{ status: string; job: JobListing }> {
  const res = await fetch(`${BASE_URL}/api/admin/jobs/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  if (!res.ok) throw new Error("Failed to add job");
  return res.json();
}

export async function deleteAdminJob(jobId: string): Promise<{ status: string; deletedId: string }> {
  const res = await fetch(`${BASE_URL}/api/admin/jobs/${jobId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete job");
  return res.json();
}

export async function fetchAdminStats(): Promise<{
  totalUsers: number;
  totalJobs: number;
  dailyVisitors: number;
  averageMatchScore: number;
  datasetStatus: string;
}> {
  const res = await fetch(`${BASE_URL}/api/admin/stats`);
  if (!res.ok) throw new Error("Failed to fetch admin stats");
  return res.json();
}
