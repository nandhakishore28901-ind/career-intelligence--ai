import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Cpu, Sparkles, TrendingUp, ShieldCheck, Briefcase, Award, Zap } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sparkles,
      title: "Gemini-Powered Career Coaching",
      desc: "Instant resume audits, tailored interview prep, and structured roadmap suggestions delivered by advanced AI."
    },
    {
      icon: Cpu,
      title: "GPU-Accelerated Match Analytics",
      desc: "NVIDIA RAPIDS cuDF processes thousands of data-points instantly, scoring your profile against 1000+ listings in seconds."
    },
    {
      icon: TrendingUp,
      title: "Interactive Skill Gap Roadmaps",
      desc: "Visualize exact requirements for high-paying roles and get customized learning materials to bridge the gaps."
    },
    {
      icon: ShieldCheck,
      title: "ATS Resume Optimization",
      desc: "Upload and analyze your resume against real recruiter schemas, boosting search performance and keyword match rate."
    }
  ];

  const stats = [
    { value: "9.0x", label: "Data Pipeline Acceleration via NVIDIA RAPIDS" },
    { value: "1,000+", label: "Real-time Job Listings Indexed" },
    { value: "94%", label: "Placement Match Confidence" },
    { value: "< 2s", label: "Gemini Synthesis Latency" }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/10 glow-blue"></div>
      <div className="absolute top-1/2 right-1/4 -z-10 h-96 w-96 rounded-full bg-purple-600/10 glow-purple"></div>

      {/* Top Banner / Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Career Intelligence AI
          </span>
        </div>
        <button
          onClick={() => navigate("/auth")}
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium transition-all hover:bg-white/10"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="mx-auto inline-flex items-center space-x-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs text-blue-400">
            <Zap className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
            <span>NVIDIA RAPIDS & Google Cloud Architecture</span>
          </div>

          <h1 className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl bg-gradient-to-b from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
            Accelerate Your Career <br />
            With <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Intelligence AI</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-400 leading-relaxed">
            Stop guessing your job application success. Leverage enterprise-grade big data pipelines, 
            NVIDIA GPU accelerations, and Gemini models to design your path to elite tech companies.
          </p>

          <div className="flex justify-center space-x-4 pt-4">
            <button
              onClick={() => navigate("/auth")}
              className="group flex items-center space-x-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => navigate("/architecture")}
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-gray-300 hover:bg-white/10 transition-all"
            >
              Explore Architecture
            </button>
          </div>
        </motion.div>

        {/* Mockup Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/30 shadow-2xl p-2 max-w-5xl mx-auto"
        >
          <div className="rounded-xl bg-[#030712] p-4 text-left border border-white/5 space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center space-x-2">
                <span className="h-3 w-3 rounded-full bg-red-500"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                <span className="h-3 w-3 rounded-full bg-green-500"></span>
                <span className="text-xs text-gray-500 font-mono pl-4">career-intelligence-ai://dashboard</span>
              </div>
              <span className="rounded-md bg-blue-500/15 px-2.5 py-0.5 font-mono text-[10px] text-blue-400 border border-blue-500/20">
                GPU CORE: STABLE
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-panel p-4 rounded-xl space-y-2">
                <span className="text-xs text-gray-400 uppercase tracking-wider">Job Match Score</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-extrabold text-blue-400">92%</span>
                  <span className="text-xs text-green-400">▲ Optimal</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 w-[92%]"></div>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-xl space-y-2">
                <span className="text-xs text-gray-400 uppercase tracking-wider">ATS Resume Audit</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-extrabold text-purple-400">84/100</span>
                  <span className="text-xs text-yellow-400">Needs Keywords</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-[84%]"></div>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-xl space-y-2">
                <span className="text-xs text-gray-400 uppercase tracking-wider">RAPIDS Pipeline Speedup</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-extrabold text-green-400">9.0x</span>
                  <span className="text-xs text-green-400">GPU Accelerated</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-full"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="border-y border-white/5 bg-slate-900/10 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((st, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-display text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  {st.value}
                </h3>
                <p className="text-xs text-gray-400 uppercase tracking-wider px-4">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Complete Toolkit for Modern Job Hunters
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Harnessing the synergistic capabilities of cloud BigQuery, NVIDIA performance GPUs, and Gemini AI models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((ft, idx) => {
            const Icon = ft.icon;
            return (
              <div key={idx} className="glass-panel glass-panel-hover p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-500/20 text-blue-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {ft.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {ft.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action Footer */}
      <section className="border-t border-white/5 py-20 text-center relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-blue-950/10"></div>
        <div className="mx-auto max-w-4xl px-6 space-y-6">
          <Award className="mx-auto h-12 w-12 text-purple-400" />
          <h2 className="font-display text-3xl font-bold">
            Are You Ready to Out-Perform?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Create your account now to unlock direct access to our full suite of AI advisors, resume keyword scanners, and RAPIDS-enabled market metrics.
          </p>
          <button
            onClick={() => navigate("/auth")}
            className="inline-flex items-center space-x-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 hover:scale-[1.02] hover:shadow-blue-500/30 transition-all cursor-pointer"
          >
            <span>Start Free Profile Analysis</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
