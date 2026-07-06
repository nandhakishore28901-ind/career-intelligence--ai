import { motion } from "motion/react";
import { Cpu, Cloud, Database, Sparkles, LayoutDashboard, Share2, Server, HelpCircle, HardDrive, ArrowRight, Layers } from "lucide-react";

export default function ArchitecturePage() {
  const pipelineStages = [
    {
      step: "01",
      icon: HardDrive,
      title: "Raw CSV Datasets",
      desc: "Raw collections indexing 1,000 job vacancies, 500 student profiles, skill dictionaries, and salary matrices.",
      color: "border-gray-500/20 text-gray-400 bg-gray-500/5"
    },
    {
      step: "02",
      icon: Cloud,
      title: "Google Cloud Storage",
      desc: "Durable object buckets storing cold CSV backups, secure resume text archives, and pipeline manifests.",
      color: "border-blue-500/20 text-blue-400 bg-blue-500/5"
    },
    {
      step: "03",
      icon: Database,
      title: "Google BigQuery",
      desc: "Serverless data warehouse indexing and pre-filtering listings, performing initial dedup and staging queries.",
      color: "border-indigo-500/20 text-indigo-400 bg-indigo-500/5"
    },
    {
      step: "04",
      icon: Cpu,
      title: "NVIDIA RAPIDS cuDF",
      desc: "GPU-accelerated DataFrames performing high-concurrency schema joins and keyword distance scoring on CUDA cores.",
      color: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5"
    },
    {
      step: "05",
      icon: Sparkles,
      title: "Gemini AI Engine",
      desc: "Generative AI model reading optimized GPU pipelines, running real-time resume audits and skill roadmaps.",
      color: "border-purple-500/20 text-purple-400 bg-purple-500/5"
    },
    {
      step: "06",
      icon: Server,
      title: "Analytics Server",
      desc: "Express.js API endpoints serving processed metadata, caching matched parameters, and organizing endpoints.",
      color: "border-pink-500/20 text-pink-400 bg-pink-500/5"
    },
    {
      step: "07",
      icon: LayoutDashboard,
      title: "Student Cockpit",
      desc: "Polished React dashboard displaying skills radars, salary project curves, match metrics, and coaching chat logs.",
      color: "border-amber-500/20 text-amber-400 bg-amber-500/5"
    }
  ];

  const gcpServices = [
    {
      name: "BigQuery",
      desc: "A fully-managed enterprise data warehouse that handles massive queries over petabyte-scale datasets. We leverage it to run baseline joins on raw student datasets."
    },
    {
      name: "Cloud Storage",
      desc: "Durable, secure object storage. Ideal for storing bulk CSV records and raw resume files uploaded by students before ingestion pipelines trigger."
    },
    {
      name: "Gemini AI",
      desc: "Advanced generative large language model. Exclusively handled server-side to execute structured ATS resume auditing, roadmap suggestions, and interactive career coaching."
    },
    {
      name: "Looker Studio",
      desc: "Business intelligence platform connected directly to BigQuery, ideal for generating executive reports of university-wide hiring statistics and hiring partner pipelines."
    },
    {
      name: "Cloud Run",
      desc: "Serverless container execution platform hosting our fast Express and React stack on highly available global container instances."
    }
  ];

  const nvidiaTech = [
    {
      name: "NVIDIA Tensor Core GPUs",
      desc: "High-performance processing engines featuring specialized Tensor cores that parallelize mathematical computations over high-density matrix variables."
    },
    {
      name: "NVIDIA RAPIDS",
      desc: "An open-source suite of GPU-accelerated data science and machine learning libraries, built to speed up data pipelines completely on CUDA cores."
    },
    {
      name: "cuDF (GPU DataFrames)",
      desc: "A GPU DataFrame library that mimics pandas. It lets data engineers run identical pandas-like Python commands (joins, filters, merges) up to 20x faster with zero CPU overhead."
    },
    {
      name: "GPU DataFrames memory (UCX)",
      desc: "Maintains zero-copy memory transfers between GPU cores to completely avoid typical system memory bottlenecks."
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-12">
      {/* Page Title */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="font-display text-2xl font-bold">System Architecture & Pipeline Blueprints</h2>
        <p className="text-sm text-gray-400">
          Discover how Career Intelligence AI combines enterprise Google Cloud services with cutting-edge NVIDIA GPU-accelerated computing.
        </p>
      </div>

      {/* Visual Pipeline flow */}
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Layers className="h-5 w-5 text-blue-400 animate-pulse" />
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
            End-to-End Pipeline Workflow Diagram
          </h3>
        </div>

        {/* Linear/flex flow of steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4 relative">
          {pipelineStages.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div key={idx} className={`glass-panel p-4 rounded-xl border flex flex-col justify-between space-y-3 relative ${st.color}`}>
                <div className="space-y-2">
                  <div className="flex justify-between items-center font-mono">
                    <span className="text-[10px] text-gray-500">STAGE</span>
                    <span className="text-xs font-bold text-gray-300">{st.step}</span>
                  </div>
                  <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="text-xs font-bold text-white leading-tight">{st.title}</h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed font-sans">{st.desc}</p>
                </div>

                {/* Arrow connector for large screens (except last card) */}
                {idx < 6 && (
                  <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-20">
                    <ArrowRight className="h-4.5 w-4.5 text-gray-600" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side: Google Cloud vs NVIDIA technologies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/5 pt-10">
        
        {/* Google Cloud Services */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3 bg-blue-500/10 p-4 border border-blue-500/20 rounded-xl">
            <Cloud className="h-6 w-6 text-blue-400" />
            <div>
              <h3 className="font-display font-bold text-white">Google Cloud Stack Ecosystem</h3>
              <p className="text-xs text-blue-300">Enterprise data storage, analytics warehouses, and serverless compute models.</p>
            </div>
          </div>

          <div className="space-y-4">
            {gcpServices.map((gcp, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-blue-400 font-mono uppercase tracking-wider">{gcp.name}</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{gcp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* NVIDIA GPU accelerated stack */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3 bg-emerald-500/10 p-4 border border-emerald-500/20 rounded-xl">
            <Cpu className="h-6 w-6 text-emerald-400" />
            <div>
              <h3 className="font-display font-bold text-white">NVIDIA Accelerated Computing Stack</h3>
              <p className="text-xs text-emerald-300">GPU hardware integrations, RAPIDS data science frameworks, and UCX memory buffers.</p>
            </div>
          </div>

          <div className="space-y-4">
            {nvidiaTech.map((nv, idx) => (
              <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider">{nv.name}</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">{nv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
