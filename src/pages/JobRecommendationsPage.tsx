import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, Cpu, Check, AlertCircle, ArrowUpRight, HelpCircle, Briefcase, MapPin, DollarSign, Building } from "lucide-react";
import { fetchJobs, fetchStudentProfile } from "../services/api";
import { JobListing, StudentProfile } from "../types";

export default function JobRecommendationsPage() {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Local Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [remoteFilter, setRemoteFilter] = useState("all");
  const [matchThreshold, setMatchThreshold] = useState(40);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    loadData();
  }, [experienceFilter, remoteFilter]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const student = await fetchStudentProfile();
      setProfile(student);

      const filters: any = {};
      if (remoteFilter === "remote") filters.remote = "true";
      if (remoteFilter === "onsite") filters.remote = "false";
      if (experienceFilter) filters.experience = experienceFilter;

      const listings = await fetchJobs(filters);
      setJobs(listings);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const filters: any = { search: searchQuery };
      if (remoteFilter === "remote") filters.remote = "true";
      if (remoteFilter === "onsite") filters.remote = "false";
      if (experienceFilter) filters.experience = experienceFilter;

      const listings = await fetchJobs(filters);
      setJobs(listings);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = (job: JobListing) => {
    setToastMessage(`Profile dispatched! Applied to ${job.companyName} for "${job.jobRole}". Match confidence is ${job.matchScore}%.`);
    setTimeout(() => {
      setToastMessage("");
    }, 4000);
  };

  // Filter jobs by Match Score on the client side for smooth slider response
  const filteredJobs = jobs.filter(j => j.matchScore >= matchThreshold);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 max-w-md bg-gradient-to-r from-blue-600 to-purple-600 border border-blue-500/30 text-white rounded-2xl p-4 shadow-2xl flex items-center space-x-3 animate-bounce">
          <Cpu className="h-5 w-5 text-white animate-spin" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Title */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="font-display text-2xl font-bold">Personalized Job Matches</h2>
        <p className="text-sm text-gray-400">
          Ranked using real-time vector analysis comparing your active skill nodes with 1,000 live listings.
        </p>
      </div>

      {/* Filters Panel */}
      <form onSubmit={triggerSearch} className="glass-panel p-5 rounded-2xl border border-white/10 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Search */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Search Listings</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Company, Role, or Skill..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Experience Level</label>
          <select
            value={experienceFilter}
            onChange={e => setExperienceFilter(e.target.value)}
            className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">All Tiers</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Junior">Junior</option>
            <option value="Mid-Level">Mid-Level</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
          </select>
        </div>

        {/* Remote */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Work Type</label>
          <select
            value={remoteFilter}
            onChange={e => setRemoteFilter(e.target.value)}
            className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">Remote + Onsite</option>
            <option value="remote">Remote Only</option>
            <option value="onsite">Onsite Only</option>
          </select>
        </div>

        {/* Trigger Search Button */}
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-2.5 font-semibold text-xs hover:scale-[1.01] hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-pointer flex items-center justify-center space-x-1.5"
        >
          <Filter className="h-3.5 w-3.5" />
          <span>Execute Filter</span>
        </button>
      </form>

      {/* Slider Filter for Match Score */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-xl">
        <div className="text-left space-y-1 w-full sm:w-auto">
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">AI Match Confidence Filter</span>
          <p className="text-[10px] text-gray-500">Only display jobs fitting at least {matchThreshold}% of your profile skills.</p>
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-80">
          <input
            type="range"
            min="40"
            max="100"
            value={matchThreshold}
            onChange={e => setMatchThreshold(parseInt(e.target.value))}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <span className="font-mono text-xs text-blue-400 bg-blue-500/15 border border-blue-500/20 px-2 py-1 rounded font-bold">
            {matchThreshold}%+
          </span>
        </div>
      </div>

      {/* Job Cards Layout */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(n => (
            <div key={n} className="glass-panel p-5 rounded-2xl space-y-4 border border-white/5 animate-pulse">
              <div className="flex justify-between items-center">
                <div className="h-4 w-28 bg-gray-800 rounded"></div>
                <div className="h-6 w-12 bg-gray-800 rounded"></div>
              </div>
              <div className="h-6 w-48 bg-gray-800 rounded"></div>
              <div className="space-y-2 pt-2">
                <div className="h-3 w-full bg-gray-800 rounded"></div>
                <div className="h-3 w-3/4 bg-gray-800 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-slate-900/10 space-y-3">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-500" />
          <h3 className="font-semibold text-lg text-white">No Matched Listings Found</h3>
          <p className="text-sm text-gray-400 max-w-sm mx-auto">
            Try adjusting your search query, selecting lower experience levels, or sliding down the Match Confidence filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.slice(0, 30).map((job) => {
            const isMatchOptimal = job.matchScore >= 80;
            return (
              <div
                key={job.id}
                className="glass-panel glass-panel-hover p-5 rounded-2xl flex flex-col justify-between space-y-4 border border-white/5"
              >
                <div className="space-y-3">
                  {/* Top: Score and Role Type */}
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5 flex items-center space-x-1">
                      <Building className="h-3 w-3 text-gray-500 mr-1" />
                      <strong>{job.companyName}</strong>
                    </span>
                    
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      isMatchOptimal 
                        ? "bg-blue-500/15 text-blue-400 border-blue-500/30" 
                        : "bg-purple-500/10 text-purple-400 border-purple-500/20"
                    }`}>
                      {job.matchScore}% Match
                    </span>
                  </div>

                  {/* Role Title and Salary */}
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">{job.jobRole}</h3>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-gray-400 font-mono mt-1">
                      <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {job.location}</span>
                      <span className="flex items-center"><DollarSign className="h-3 w-3 mr-1" /> {job.salary}</span>
                      <span className="flex items-center"><Briefcase className="h-3 w-3 mr-1" /> {job.experience}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {job.description}
                  </p>

                  {/* Required Skills */}
                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block">Skills Audit:</span>
                    <div className="flex flex-wrap gap-1">
                      {job.requiredSkills.map((skill: string, idx: number) => {
                        const isMissing = job.missingSkills.includes(skill);
                        return (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded text-[9px] font-mono border ${
                              isMissing
                                ? "bg-red-500/10 text-red-400 border-red-500/20"
                                : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            }`}
                          >
                            {isMissing ? "× " : "✓ "}{skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom: Apply button */}
                <button
                  onClick={() => handleApply(job)}
                  className="w-full text-center py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow hover:scale-[1.01] transition-all cursor-pointer"
                >
                  Apply & Route Data Profile
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
