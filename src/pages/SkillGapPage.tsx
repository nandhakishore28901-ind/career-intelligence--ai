import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Award, Sparkles, AlertTriangle, Play, Loader2, BookOpen, Clock, Activity, Target } from "lucide-react";
import { analyzeSkillGap, fetchStudentProfile } from "../services/api";
import { SkillGapItem, StudentProfile } from "../types";

export default function SkillGapPage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [targetRole, setTargetRole] = useState("AI Engineer");
  const [gapSummary, setGapSummary] = useState("");
  const [requiredLevel, setRequiredLevel] = useState(85);
  const [gaps, setGaps] = useState<SkillGapItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);

  useEffect(() => {
    loadProfileAndGaps();
  }, []);

  const loadProfileAndGaps = async () => {
    try {
      setIsLoading(true);
      const student = await fetchStudentProfile();
      setProfile(student);
      
      // Perform initial evaluation
      const res = await analyzeSkillGap(targetRole, student.skills);
      setGapSummary(res.gapSummary);
      setRequiredLevel(res.requiredLevel);
      setGaps(res.skillGaps);
      setIsSimulated(res.isSimulated || false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSynthesize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      setIsLoading(true);
      const res = await analyzeSkillGap(targetRole, profile.skills);
      setGapSummary(res.gapSummary);
      setRequiredLevel(res.requiredLevel);
      setGaps(res.skillGaps);
      setIsSimulated(res.isSimulated || false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Totals for metrics
  const totalHours = gaps.reduce((acc, curr) => acc + curr.estimatedHours, 0);
  const highPriorityCount = gaps.filter(g => g.priority === "High").length;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="font-display text-2xl font-bold">Interactive Skill Gap Analysis</h2>
        <p className="text-sm text-gray-400">
          Cross-compare your active student profile against elite industry benchmarks. Trigger Gemini to map your learning roadmap.
        </p>
      </div>

      {/* Target Selector Card */}
      <form onSubmit={handleSynthesize} className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-4 items-end justify-between">
        <div className="space-y-1.5 flex-1 max-w-md">
          <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Target Career Path</label>
          <select
            value={targetRole}
            onChange={e => setTargetRole(e.target.value)}
            className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
          >
            <option value="AI Engineer">AI Engineer (NVIDIA Stack)</option>
            <option value="Machine Learning Engineer">Machine Learning Specialist</option>
            <option value="Data Scientist">Data Scientist (RAPIDS / BigQuery)</option>
            <option value="Software Engineer">Core Software Engineer (Full Stack)</option>
            <option value="Data Engineer">Big Data Engineer</option>
            <option value="Cloud Architect">Cloud Infrastructure Architect</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl px-5 py-2.5 font-semibold text-xs hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center space-x-1.5 cursor-pointer"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          <span>Synthesize AI Bridge Blueprint</span>
        </button>
      </form>

      {isLoading ? (
        <div className="min-h-[300px] flex flex-col items-center justify-center space-y-4 glass-panel rounded-2xl">
          <Loader2 className="h-10 w-10 text-purple-500 animate-spin" />
          <p className="text-xs font-mono text-gray-400 tracking-widest uppercase">GEMINI COMPUTING LEARNING BLUEPRINTS...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Summary and Gaps Breakdown (Left + Middle Column) */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Advisor Card */}
            <div className="glass-panel p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-blue-500/5 rounded-full blur-2xl"></div>
              <div className="flex items-start space-x-3">
                <Sparkles className="h-6 w-6 text-blue-400 flex-shrink-0 animate-pulse" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-blue-300 uppercase tracking-wider">AI Executive Advisor Analysis</h3>
                  <p className="text-sm text-gray-200 leading-relaxed italic">
                    "{gapSummary}"
                  </p>
                  {isSimulated && (
                    <span className="text-[9px] text-gray-500 font-mono block">
                      *(Displaying simulated professional analytics blueprint. Gemini credentials loading)*
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* List of Skills Progress bars */}
            <div className="glass-panel p-5 rounded-2xl space-y-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Skills Match & Learning Curves
              </h3>

              <div className="space-y-5">
                {gaps.map((gap, idx) => (
                  <div key={idx} className="space-y-2 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <div className="flex justify-between text-xs items-center">
                      <div className="space-y-0.5">
                        <span className="font-bold text-white font-mono">{gap.name}</span>
                        <div className="flex space-x-2 text-[10px] text-gray-400">
                          <span className={`px-1.5 py-0.5 rounded ${
                            gap.priority === "High" ? "bg-red-500/10 text-red-400" : "bg-yellow-500/10 text-yellow-400"
                          }`}>Priority: {gap.priority}</span>
                          <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">Difficulty: {gap.difficulty}</span>
                        </div>
                      </div>
                      <div className="text-right font-mono text-[11px]">
                        Current: <span className="text-purple-400 font-bold">{gap.currentLevel}%</span> / Required: <span className="text-blue-400 font-bold">{gap.requiredLevel}%</span>
                      </div>
                    </div>

                    {/* Progress slider bar */}
                    <div className="h-2 w-full bg-slate-950 rounded-full relative overflow-hidden">
                      {/* Required overlay */}
                      <div className="absolute top-0 bottom-0 left-0 bg-blue-500/25" style={{ width: `${gap.requiredLevel}%` }}></div>
                      {/* Current level */}
                      <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: `${gap.currentLevel}%` }}></div>
                    </div>

                    {/* Learning Resources */}
                    <div className="bg-slate-950/40 rounded-xl p-3 border border-white/5 text-xs text-gray-400 space-y-1">
                      <span className="font-semibold text-gray-300 uppercase tracking-wider text-[9px] flex items-center"><BookOpen className="h-3 w-3 mr-1 text-blue-400" /> Suggested Study Materials:</span>
                      <ul className="list-disc pl-4 space-y-1">
                        {gap.resources.map((resItem, index) => (
                          <li key={index} className="text-[11px] leading-relaxed">{resItem}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics & Study Estimations (Right Column) */}
          <div className="space-y-6">
            {/* Core Metrics Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Weekly Study Metrics
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
                  <div className="flex justify-between text-gray-400">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-[10px] font-semibold">EST. HOURS</span>
                  </div>
                  <span className="text-2xl font-black text-white block">{totalHours}h</span>
                  <p className="text-[9px] text-gray-400 leading-normal">To complete required skill thresholds.</p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
                  <div className="flex justify-between text-gray-400">
                    <Target className="h-4 w-4 text-rose-400" />
                    <span className="text-[10px] font-semibold">HIGH FOCUS</span>
                  </div>
                  <span className="text-2xl font-black text-white block">{highPriorityCount}</span>
                  <p className="text-[9px] text-gray-400 leading-normal">Critical missing modules to bridge first.</p>
                </div>
              </div>

              <div className="bg-slate-950/40 border border-white/10 rounded-xl p-4 text-xs space-y-2">
                <span className="font-semibold text-white uppercase tracking-wider text-[10px] flex items-center"><Activity className="h-3.5 w-3.5 mr-1 text-emerald-400 animate-pulse" /> Accelerator Benchmark:</span>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Focusing on <strong>NVIDIA RAPIDS & cuDF</strong> first yields a <strong>15% increase</strong> in your overall Job Match Score across the 1000 listings indexed.
                </p>
              </div>
            </div>

            {/* Simulated Roadmap Steps Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                Adaptive Roadmap Track
              </h3>

              <div className="space-y-4 font-mono text-[11px]">
                <div className="flex space-x-3 items-start">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/15 border border-purple-500/20 text-purple-400">1</span>
                  <div>
                    <span className="font-bold text-white block">Week 1: Foundations</span>
                    <span className="text-gray-400">Accelerate CSV ingestion with cuDF, replace standard pandas scripts.</span>
                  </div>
                </div>

                <div className="flex space-x-3 items-start">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/15 border border-blue-500/20 text-blue-400">2</span>
                  <div>
                    <span className="font-bold text-white block">Week 2: Advanced Joins</span>
                    <span className="text-gray-400">Configure GPU DataFrame operations, sync datasets into BigQuery.</span>
                  </div>
                </div>

                <div className="flex space-x-3 items-start">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/20 text-emerald-400">3</span>
                  <div>
                    <span className="font-bold text-white block">Week 3: Gemini Integrations</span>
                    <span className="text-gray-400">Build Python server routines to request Gemini structured JSON reports.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
