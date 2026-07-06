import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar
} from "recharts";
import {
  Sparkles, Award, TrendingUp, CheckCircle, AlertTriangle, DollarSign, Briefcase, ShieldAlert,
  Loader2, ArrowUpRight, HelpCircle, RefreshCw
} from "lucide-react";
import { fetchStudentProfile, updateStudentProfile } from "../services/api";
import { StudentProfile } from "../types";

export default function DashboardPage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"charts" | "skills">("charts");
  const [isUpdating, setIsUpdating] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setIsLoading(true);
      const data = await fetchStudentProfile();
      setProfile(data);
    } catch (err) {
      console.error("Failed to load profile data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !newSkillInput.trim()) return;
    
    // Add unique skill
    if (profile.skills.map(s => s.toLowerCase()).includes(newSkillInput.trim().toLowerCase())) {
      setNewSkillInput("");
      return;
    }

    try {
      setIsUpdating(true);
      const updatedSkills = [...profile.skills, newSkillInput.trim()];
      const res = await updateStudentProfile({ skills: updatedSkills });
      setProfile(res.profile);
      setNewSkillInput("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemoveSkill = async (skillToRemove: string) => {
    if (!profile) return;
    try {
      setIsUpdating(true);
      const updatedSkills = profile.skills.filter(s => s !== skillToRemove);
      const res = await updateStudentProfile({ skills: updatedSkills });
      setProfile(res.profile);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712] text-white">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
          <p className="text-sm font-mono tracking-widest text-gray-400">LOADING COCKPIT METRICS...</p>
        </div>
      </div>
    );
  }

  // Dashboard calculations
  const matchScore = profile?.matchScore || 88;
  const resumeScore = profile?.resumeScore || 84;
  const skillsCount = profile?.skills.length || 8;
  const expectedSalary = profile?.expectedSalary || "$110k+";
  const appliedJobs = profile?.jobsApplied || 12;

  // Static Data for Charts
  const skillsRadarData = [
    { subject: "Languages", A: 85, B: 90, fullMark: 100 },
    { subject: "Frameworks", A: 92, B: 85, fullMark: 100 },
    { subject: "Database", A: 75, B: 80, fullMark: 100 },
    { subject: "Cloud Eng.", A: 60, B: 85, fullMark: 100 },
    { subject: "AI/RAPIDS", A: 50, B: 90, fullMark: 100 },
    { subject: "DevOps", A: 45, B: 75, fullMark: 100 }
  ];

  const jobCategoryData = [
    { name: "Software Eng", value: 400 },
    { name: "AI/ML Eng", value: 300 },
    { name: "Data Engineer", value: 180 },
    { name: "Cloud Architect", value: 120 }
  ];

  const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"];

  const salaryTrendsData = [
    { name: "Entry", traditional: 72, accelerated: 85, target: 95 },
    { name: "Junior", traditional: 88, accelerated: 110, target: 120 },
    { name: "Mid-Level", traditional: 115, accelerated: 145, target: 155 },
    { name: "Senior", traditional: 140, accelerated: 190, target: 210 },
    { name: "Staff/Lead", traditional: 175, accelerated: 240, target: 260 }
  ];

  const weeklyProgressData = [
    { name: "Week 1", resumesSent: 3, interviews: 1, testsCompleted: 2 },
    { name: "Week 2", resumesSent: 5, interviews: 2, testsCompleted: 4 },
    { name: "Week 3", resumesSent: 8, interviews: 3, testsCompleted: 5 },
    { name: "Week 4", resumesSent: 12, interviews: 4, testsCompleted: 8 }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Welcome Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white">
              Welcome Back, {profile?.name || "Candidate"}
            </h1>
            <Sparkles className="h-5 w-5 text-purple-400 animate-pulse" />
          </div>
          <p className="text-sm text-gray-400">
            System dataset initialized. Traditional vs. GPU Accelerated engines are running.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
          <span className="text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-md">
            PIPELINE STATUS: ACTIVE
          </span>
          <button
            onClick={loadProfile}
            className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grid of Key Score Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Job Match Score Card */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Job Match Score</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/20 text-blue-400">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-blue-400 tracking-tight">{matchScore}%</span>
            <span className="text-xs text-green-400">▲ Optimum</span>
          </div>
          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: `${matchScore}%` }}></div>
          </div>
          <p className="text-[10px] text-gray-400 leading-normal">
            Calculated over 1,000 real-time listings relative to your active skill nodes.
          </p>
        </div>

        {/* Resume Score Card */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Resume ATS Rating</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/15 border border-purple-500/20 text-purple-400">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-purple-400 tracking-tight">{resumeScore}/100</span>
            <span className="text-xs text-yellow-400">▲ Competitive</span>
          </div>
          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${resumeScore}%` }}></div>
          </div>
          <p className="text-[10px] text-gray-400 leading-normal">
            Improve ATS performance by adding requested keywords on the Analyzer page.
          </p>
        </div>

        {/* Skills Nodes */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Skills Completed</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/20 text-emerald-400">
              <CheckCircle className="h-4 w-4" />
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-black text-emerald-400 tracking-tight">{skillsCount}</span>
            <span className="text-xs text-gray-400">Nodes Active</span>
          </div>
          <div className="flex flex-wrap gap-1 max-h-[44px] overflow-hidden">
            {profile?.skills.slice(0, 4).map((sk, idx) => (
              <span key={idx} className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono">
                {sk}
              </span>
            ))}
            {(profile?.skills.length || 0) > 4 && (
              <span className="bg-gray-800 text-gray-400 px-1 py-0.5 rounded text-[9px] font-mono">
                +{profile!.skills.length - 4} more
              </span>
            )}
          </div>
          <p className="text-[10px] text-gray-400 leading-normal">
            Add high-demand GPU skills to accelerate matches.
          </p>
        </div>

        {/* Salary / Applied / Confidence block */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Salary Prediction & AI</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 border border-amber-500/20 text-amber-400">
              <DollarSign className="h-4 w-4" />
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-black text-amber-400 tracking-tight">{expectedSalary}</span>
            <span className="text-xs text-green-400">▲ +14%</span>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-2 text-[10px] text-gray-400 font-mono">
            <div>
              Applied: <span className="text-white font-bold">{appliedJobs} roles</span>
            </div>
            <div>
              AI Conf: <span className="text-green-400 font-bold">94%</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 leading-normal">
            Calculated based on NVIDIA accelerated career data pipelines.
          </p>
        </div>
      </div>

      {/* Main Area: Switch Tabs or Section Header */}
      <div className="flex border-b border-white/5 p-1 max-w-xs bg-slate-950/60 rounded-xl border">
        <button
          onClick={() => setActiveTab("charts")}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all ${
            activeTab === "charts" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow" : "text-gray-400 hover:text-white"
          }`}
        >
          Visual Analytics
        </button>
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all ${
            activeTab === "skills" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow" : "text-gray-400 hover:text-white"
          }`}
        >
          My Profile Skills ({skillsCount})
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === "charts" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Skills Radar */}
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Skills Architecture Index (Radar)
              </h3>
              <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-mono">
                Current vs. Target Role
              </span>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillsRadarData}>
                  <PolarGrid stroke="rgba(255, 255, 255, 0.08)" />
                  <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255, 255, 255, 0.1)" tick={{ fill: "#64748b", fontSize: 10 }} />
                  <Radar name="My Level" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                  <Radar name="Market Target" dataKey="B" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#fff" }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Salary Prediction Trends */}
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Salary Predictions & Projections ($k)
              </h3>
              <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 font-mono">
                Accelerated Advantage
              </span>
            </div>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salaryTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={[50, 300]} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="traditional" stroke="#ef4444" strokeWidth={2} name="Traditional Degree Baseline" activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="accelerated" stroke="#3b82f6" strokeWidth={3} name="GPU Accelerated Track" />
                  <Line type="monotone" dataKey="target" stroke="#10b981" strokeDasharray="5 5" strokeWidth={2} name="Elite Enterprise Offers" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Job Category Distribution */}
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              Job Category Distribution Matching
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={jobCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {jobCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {jobCategoryData.map((val, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
                      <span className="text-gray-400 font-medium">{val.name}</span>
                    </div>
                    <span className="font-mono text-white font-bold">
                      {Math.round((val.value / 1000) * 100)}% Match Density
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chart 4: Weekly Engagement Progress */}
          <div className="glass-panel p-5 rounded-2xl space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
              Weekly Application & Interview Progress
            </h3>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyProgressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="resumesSent" fill="#8b5cf6" name="Resumes Processed" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="interviews" fill="#3b82f6" name="Interviews Scheduled" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="testsCompleted" fill="#10b981" name="Skill Tests Passed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold">Manage Core Skills Database</h3>
            <p className="text-xs text-gray-400">
              Updating your profile triggers automatic recalculation of job matches across the database on the backend.
            </p>
          </div>

          <form onSubmit={handleAddSkill} className="flex gap-2 max-w-md">
            <input
              type="text"
              required
              disabled={isUpdating}
              placeholder="Add Python, TensorFlow, CUDA, React, etc."
              value={newSkillInput}
              onChange={e => setNewSkillInput(e.target.value)}
              className="flex-1 bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={isUpdating || !newSkillInput.trim()}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl text-sm hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center space-x-1.5 cursor-pointer"
            >
              {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : <span>Add Skill Node</span>}
            </button>
          </form>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Active Skill Nodes ({profile?.skills.length})</h4>
            <div className="flex flex-wrap gap-2">
              {profile?.skills.map((sk, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-2 bg-slate-950/60 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-mono text-gray-200 group hover:border-blue-500/30 transition-all"
                >
                  <span>{sk}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(sk)}
                    disabled={isUpdating}
                    className="text-gray-500 hover:text-red-400 hover:scale-115 transition-all focus:outline-none"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3 rounded-lg border border-blue-500/10 bg-blue-500/5 p-4 max-w-2xl">
            <ShieldAlert className="h-5 w-5 text-blue-400 flex-shrink-0" />
            <div className="text-xs text-blue-300 leading-normal">
              <strong>Interactive State Sync:</strong> Removing or adding skills here will instantly recalculate matching percentages on the <strong>Job Recommendations</strong> page!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
