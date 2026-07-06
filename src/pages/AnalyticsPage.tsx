import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  AreaChart, Area, LineChart, Line, ComposedChart, Cell
} from "recharts";
import { Cpu, Zap, Activity, HelpCircle, Loader2, Award, Calendar, ArrowUpRight, CheckCircle } from "lucide-react";
import { fetchPerformanceStats } from "../services/api";

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const data = await fetchPerformanceStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030712]">
        <div className="flex flex-col items-center space-y-3">
          <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
          <p className="text-xs font-mono tracking-widest text-gray-400">PULLING RAPIDS PIPELINE PERFORMANCE BENCHMARKS...</p>
        </div>
      </div>
    );
  }

  // Charts Mock Datasets
  const pipelineComparisonData = [
    { name: "Traditional (CPU)", durationMinutes: 18, color: "#ef4444" },
    { name: "Accelerated (GPU)", durationMinutes: 2, color: "#10b981" }
  ];

  const applicationsHistoryData = [
    { name: "Jan", applied: 14, interviews: 2, offers: 0 },
    { name: "Feb", applied: 22, interviews: 5, offers: 1 },
    { name: "Mar", applied: 35, interviews: 9, offers: 1 },
    { name: "Apr", applied: 48, interviews: 15, offers: 2 },
    { name: "May", applied: 64, interviews: 22, offers: 4 },
    { name: "Jun", applied: 80, interviews: 32, offers: 7 }
  ];

  const skillDemandData = [
    { skill: "Python", demandIndex: 94 },
    { skill: "TypeScript", demandIndex: 88 },
    { skill: "SQL", demandIndex: 82 },
    { skill: "PyTorch", demandIndex: 78 },
    { skill: "Docker", demandIndex: 72 },
    { skill: "NVIDIA RAPIDS", demandIndex: 68 },
    { skill: "BigQuery", demandIndex: 64 }
  ];

  const conversionFunnelData = [
    { name: "Resumes Submitted", count: 120 },
    { name: "ATS Screens Passed", count: 84 },
    { name: "Technical Interviews", count: 35 },
    { name: "Manager Round", count: 12 },
    { name: "Job Offers Sent", count: 5 }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="font-display text-2xl font-bold">Pipeline Performance & System Analytics</h2>
        <p className="text-sm text-gray-400">
          Compare GPU-accelerated pipelines against traditional CPU structures, and explore platform activity patterns.
        </p>
      </div>

      {/* NVIDIA RAPIDS cuDF Benchmark Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph and Core Metric (Cols 1 & 2) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-black tracking-widest text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/25">
                GPU Core Benchmark
              </span>
              <h3 className="font-display text-lg font-bold text-white">NVIDIA RAPIDS cuDF Processing Advantage</h3>
            </div>
            <div className="text-right text-xs font-mono text-gray-400">
              Total Records Joined: <span className="text-white font-bold">{stats.recordCount} records</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Horizontal comparison bar */}
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pipelineComparisonData} layout="vertical">
                  <CartesianGrid stroke="rgba(255, 255, 255, 0.03)" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={10} name="Minutes" label={{ value: "Minutes", position: "insideBottom", offset: -3 }} />
                  <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={11} width={110} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 12 }} />
                  <Bar dataKey="durationMinutes" radius={[0, 4, 4, 0]}>
                    {pipelineComparisonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Speeds and statistics summary */}
            <div className="space-y-4">
              <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Acceleration Factor</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-green-400">{stats.speedup}x</span>
                  <span className="text-xs text-green-400 font-bold">Accelerated Pipeline</span>
                </div>
                <p className="text-[10px] text-gray-400">
                  GPU DataFrames run complex joins in {stats.gpuAcceleratedTimeSeconds}s vs. 18m on local CPU containers.
                </p>
              </div>

              <div className="text-xs text-gray-400 leading-relaxed font-mono">
                Platform Hardware:<br />
                <span className="text-white font-bold">{stats.metadata.gpu}</span><br />
                Stack Architecture:<br />
                <span className="text-blue-400">{stats.metadata.framework}</span>
              </div>
            </div>
          </div>

          {/* Table Stages */}
          <div className="overflow-x-auto border-t border-white/5 pt-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block mb-2">Stage Breakdown Statistics:</span>
            <table className="w-full text-left font-mono text-[10px] text-gray-400">
              <thead>
                <tr className="border-b border-white/5 text-gray-500">
                  <th className="py-2">Pipeline Stage</th>
                  <th className="py-2">CPU (Traditional)</th>
                  <th className="py-2">GPU (RAPIDS)</th>
                  <th className="py-2 text-right">Factor Speedup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {stats.pipelineStages.map((stage: any, idx: number) => (
                  <tr key={idx} className="hover:text-white transition-colors">
                    <td className="py-2.5 font-sans font-medium text-gray-300">{stage.name}</td>
                    <td className="py-2.5 text-red-400">{stage.traditional}</td>
                    <td className="py-2.5 text-green-400">{stage.rapids}</td>
                    <td className="py-2.5 text-right text-emerald-400 font-bold">{stage.speedup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Why cuDF is better Explainer card (Col 3) */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-500/20 text-purple-400">
            <Cpu className="h-6 w-6" />
          </div>
          <h3 className="font-display text-base font-bold text-white">NVIDIA cuDF Explained</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Traditional data science relies on **pandas** in Python, which processes computations on a single CPU core sequentially.
          </p>
          <p className="text-xs text-gray-400 leading-relaxed">
            By swapping pandas for **RAPIDS cuDF**, we transition computations to thousands of CUDA cores inside NVIDIA Tensor Core GPUs. 
          </p>
          <div className="space-y-2 border-t border-white/5 pt-3 text-[10px] font-mono text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3.5 w-3.5 text-green-400 flex-shrink-0" />
              <span>GPU-accelerated CSV Ingestion</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3.5 w-3.5 text-green-400 flex-shrink-0" />
              <span>Parallel DataFrame Join Queries</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-3.5 w-3.5 text-green-400 flex-shrink-0" />
              <span>Negligible memory load constraints</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Other Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Chart 1: Applications Over Time */}
        <div className="glass-panel p-5 rounded-2xl space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gray-300">
            Monthly Applications & Offer Index
          </h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={applicationsHistoryData}>
                <defs>
                  <linearGradient id="appliedGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 11 }} />
                <Area type="monotone" dataKey="applied" stroke="#8b5cf6" fillOpacity={1} fill="url(#appliedGlow)" name="Applications Sent" />
                <Area type="monotone" dataKey="offers" stroke="#10b981" fillOpacity={0} name="Offers Received" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: High Demand Skills Index */}
        <div className="glass-panel p-5 rounded-2xl space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gray-300">
            Skill demand Index (Recruiting Activity)
          </h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDemandData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} />
                <YAxis type="category" dataKey="skill" stroke="#94a3b8" fontSize={10} width={90} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 11 }} />
                <Bar dataKey="demandIndex" fill="#3b82f6" name="Demand Level" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Conversion Funnel */}
        <div className="glass-panel p-5 rounded-2xl space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-gray-300">
            Interview Conversion Funnel (Volume)
          </h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionFunnelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "1px solid rgba(255, 255, 255, 0.1)", color: "#fff", fontSize: 11 }} />
                <Bar dataKey="count" fill="#10b981" name="Candidates Remained" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
