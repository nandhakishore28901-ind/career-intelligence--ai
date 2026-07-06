import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Users, Briefcase, BarChart, Trash2, Plus, ShieldCheck, Activity,
  Loader2, Globe, Sparkles, Database, UserCheck, AlertTriangle
} from "lucide-react";
import {
  fetchAdminStats, fetchAdminUsers, fetchJobs, addAdminJob, deleteAdminJob
} from "../services/api";
import { JobListing, StudentProfile } from "../types";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<StudentProfile[]>([]);
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeploying, setIsDeploying] = useState(false);

  // Form State for new job deployment
  const [newJob, setNewJob] = useState({
    companyName: "",
    jobRole: "",
    salary: "$120k - $160k",
    location: "San Francisco, CA",
    experience: "Entry Level",
    remote: false,
    requiredSkillsStr: "Python, SQL, PyTorch",
    description: "High performance development and scalable cloud solutions."
  });

  const [toast, setToast] = useState("");

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      setIsLoading(true);
      const metrics = await fetchAdminStats();
      setStats(metrics);

      const candidates = await fetchAdminUsers();
      setUsers(candidates);

      const activeJobs = await fetchJobs({ limit: 10 });
      setJobs(activeJobs);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.companyName || !newJob.jobRole) return;

    setIsDeploying(true);
    try {
      const skillsArr = newJob.requiredSkillsStr.split(",").map(s => s.trim());
      await addAdminJob({
        companyName: newJob.companyName,
        jobRole: newJob.jobRole,
        salary: newJob.salary,
        location: newJob.location,
        experience: newJob.experience,
        remote: newJob.remote,
        requiredSkills: skillsArr,
        description: newJob.description
      });

      setToast(`Successfully deployed "${newJob.jobRole}" at ${newJob.companyName}!`);
      
      // Reset form fields
      setNewJob({
        companyName: "",
        jobRole: "",
        salary: "$120k - $160k",
        location: "San Francisco, CA",
        experience: "Entry Level",
        remote: false,
        requiredSkillsStr: "Python, SQL, PyTorch",
        description: "High performance development and scalable cloud solutions."
      });

      // Reload
      await loadAdminData();

      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeploying(false);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this job listing from the dataset?")) return;

    try {
      await deleteAdminJob(id);
      setToast("Job listing purged from active memory database.");
      await loadAdminData();
      setTimeout(() => setToast(""), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="flex flex-col items-center space-y-3">
          <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
          <p className="text-xs font-mono tracking-widest text-gray-400">PULLING DATABASE SCHEMAS AND STATS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Toast Notifier */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 max-w-md bg-gradient-to-r from-blue-600 to-emerald-600 border border-blue-500/30 text-white rounded-2xl p-4 shadow-2xl flex items-center space-x-3">
          <ShieldCheck className="h-5 w-5 text-white" />
          <span className="text-xs font-semibold">{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h2 className="font-display text-2xl font-bold">Admin Controls & Dataset Management</h2>
            <span className="text-[10px] uppercase font-mono font-black tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
              Root Level
            </span>
          </div>
          <p className="text-sm text-gray-400">
            Real-time direct manipulation over simulated BigQuery databases, student profile sheets, and active listings.
          </p>
        </div>
      </div>

      {/* Grid of Key Admin Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-gray-400">
            <span className="text-xs uppercase tracking-wider font-semibold">Total Users</span>
            <Users className="h-5 w-5 text-blue-400" />
          </div>
          <span className="text-3xl font-black text-white block">{stats.totalUsers} Candidates</span>
          <p className="text-[10px] text-gray-400 font-mono">Sync state: BigQuery + G-Suite</p>
        </div>

        {/* Total Jobs */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-gray-400">
            <span className="text-xs uppercase tracking-wider font-semibold">Indexed Jobs</span>
            <Briefcase className="h-5 w-5 text-purple-400" />
          </div>
          <span className="text-3xl font-black text-white block">{stats.totalJobs} Listings</span>
          <p className="text-[10px] text-gray-400 font-mono">Active memory collections</p>
        </div>

        {/* Daily Visitors */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-gray-400">
            <span className="text-xs uppercase tracking-wider font-semibold">Daily Visitors</span>
            <Globe className="h-5 w-5 text-emerald-400" />
          </div>
          <span className="text-3xl font-black text-white block">{stats.dailyVisitors} Hits</span>
          <p className="text-[10px] text-gray-400 font-mono">Telemetry activity logging</p>
        </div>

        {/* Avg Match Score */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-gray-400">
            <span className="text-xs uppercase tracking-wider font-semibold">Avg Match Score</span>
            <Activity className="h-5 w-5 text-amber-400" />
          </div>
          <span className="text-3xl font-black text-white block">{stats.averageMatchScore}%</span>
          <p className="text-[10px] text-gray-400 font-mono">Mean dynamic match percentage</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Manage Dataset / Add Job (Col 1) */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-5 lg:col-span-1">
          <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
            <Database className="h-5 w-5 text-purple-400" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              Deploy New Job Listing
            </h3>
          </div>

          <form onSubmit={handleCreateJob} className="space-y-4 text-xs font-sans">
            {/* Company Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase block">Company Name</label>
              <input
                type="text"
                required
                placeholder="NVIDIA, Databricks, Stripe..."
                value={newJob.companyName}
                onChange={e => setNewJob({ ...newJob, companyName: e.target.value })}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
              />
            </div>

            {/* Job Role */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase block">Job Role</label>
              <input
                type="text"
                required
                placeholder="Senior AI Engineer, Frontend dev..."
                value={newJob.jobRole}
                onChange={e => setNewJob({ ...newJob, jobRole: e.target.value })}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
              />
            </div>

            {/* Salary */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase block">Salary Range</label>
              <input
                type="text"
                required
                placeholder="$120k - $160k"
                value={newJob.salary}
                onChange={e => setNewJob({ ...newJob, salary: e.target.value })}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
              />
            </div>

            {/* Required Skills String */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase block">Required Skills (Comma separated)</label>
              <input
                type="text"
                required
                placeholder="Python, CUDA, PyTorch, Node.js"
                value={newJob.requiredSkillsStr}
                onChange={e => setNewJob({ ...newJob, requiredSkillsStr: e.target.value })}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none font-mono text-[10px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {/* Location */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 uppercase block">Location</label>
                <input
                  type="text"
                  required
                  placeholder="San Francisco, CA"
                  value={newJob.location}
                  onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                />
              </div>

              {/* Experience */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 uppercase block">Experience</label>
                <select
                  value={newJob.experience}
                  onChange={e => setNewJob({ ...newJob, experience: e.target.value })}
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid-Level">Mid-Level</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                </select>
              </div>
            </div>

            {/* Remote */}
            <div className="flex items-center space-x-2 pt-1">
              <input
                type="checkbox"
                id="remoteJob"
                checked={newJob.remote}
                onChange={e => setNewJob({ ...newJob, remote: e.target.checked })}
                className="h-4 w-4 rounded border-white/10 bg-slate-950/40 text-blue-600 focus:ring-0"
              />
              <label htmlFor="remoteJob" className="text-xs text-gray-400 select-none">Mark role as 100% remote</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isDeploying}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-2.5 font-semibold text-xs hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center justify-center space-x-1"
            >
              {isDeploying ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : <Plus className="h-4 w-4" />}
              <span>Deploy Job Record</span>
            </button>
          </form>
        </div>

        {/* Active Jobs and Candidates List (Col 2 & 3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Job database view */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Database Jobs Record Manipulator
              </h3>
              <span className="text-[10px] text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded border border-purple-500/20 font-mono">
                Recent 5 Listings
              </span>
            </div>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {jobs.slice(0, 5).map((job) => (
                <div key={job.id} className="flex justify-between items-center bg-slate-950/40 p-3 border border-white/5 rounded-xl font-mono text-[11px] hover:border-purple-500/20 transition-all">
                  <div className="space-y-0.5">
                    <span className="text-white font-bold block">{job.jobRole}</span>
                    <span className="text-gray-400 text-[10px]">Company: {job.companyName} | Salary: {job.salary}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteJob(job.id)}
                    className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all focus:outline-none"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Candidates table */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Registered Student profiles (BigQuery Synched)
              </h3>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-mono">
                Total Listed: {users.length} candidates
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-[10px] text-gray-400">
                <thead>
                  <tr className="border-b border-white/5 text-gray-500">
                    <th className="py-2">Candidate</th>
                    <th className="py-2">Resume Score</th>
                    <th className="py-2">Expected Salary</th>
                    <th className="py-2 text-right">Match Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.slice(0, 6).map((usr) => (
                    <tr key={usr.id} className="hover:text-white transition-all">
                      <td className="py-2 text-gray-300 font-sans font-medium">{usr.name}</td>
                      <td className="py-2 text-purple-400">{usr.resumeScore}/100</td>
                      <td className="py-2 text-amber-400">{usr.expectedSalary}</td>
                      <td className="py-2 text-right text-blue-400 font-bold">{usr.matchScore}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
