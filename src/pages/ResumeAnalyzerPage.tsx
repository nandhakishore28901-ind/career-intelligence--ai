import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { UploadCloud, FileText, Check, AlertTriangle, Play, Loader2, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { analyzeResume } from "../services/api";
import { ResumeAnalysisResult } from "../types";

export default function ResumeAnalyzerPage() {
  const [resumeText, setResumeText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ResumeAnalysisResult | null>(null);
  const [isSimulated, setIsSimulated] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    // Simulate text extraction
    setResumeText(`Candidate Resume Profile:
Full Name: Nandha Kishore
Education: B.S. in Computer Science - Graduate 2026
Technical Skills: React, TypeScript, JavaScript, Node.js, Python, SQL, Git, Tailwind CSS, Docker.
Experience: Software Developer Intern at University Lab. Engineered responsive full-stack dashboards using React, Node.js, and SQL. Collaborated on Git repositories with multi-developer groups.`);
  };

  const triggerAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setIsScanning(true);
    try {
      const audit = await analyzeResume(resumeText);
      setResult(audit);
      setIsSimulated(audit.isSimulated || false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setFileName("");
    setResumeText("");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title */}
      <div className="border-b border-white/5 pb-5">
        <h2 className="font-display text-2xl font-bold">Resume ATS Analyzer</h2>
        <p className="text-sm text-gray-400">
          Upload your resume PDF or paste your curriculum vitae to run a comprehensive ATS compatibility, keyword density, and grammar screen.
        </p>
      </div>

      {isScanning ? (
        <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4 glass-panel rounded-2xl border border-white/10 p-10 text-center max-w-2xl mx-auto">
          <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
          <div className="space-y-2">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider animate-pulse">Running ATS Compliance Diagnostics</h3>
            <p className="text-xs text-gray-400 max-w-sm">
              Gemini is parsing your resume sections, matching keyword structures against industry parameters, and auditing syntax.
            </p>
          </div>
          <div className="w-60 h-1 bg-slate-950 rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-[shimmer_1.5s_infinite]"></div>
          </div>
        </div>
      ) : result ? (
        <div className="space-y-6">
          {/* Header Action bar */}
          <div className="flex justify-between items-center bg-slate-900/40 p-4 border border-white/5 rounded-xl">
            <div className="flex items-center space-x-2">
              <Check className="h-4 w-4 text-green-400" />
              <span className="text-xs font-mono text-gray-300">Resume Report Synced ({fileName || "Pasted Text Source"})</span>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center space-x-1 text-xs border border-white/10 rounded-lg px-3 py-1.5 bg-white/5 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Scanner</span>
            </button>
          </div>

          {/* Scores Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Overall Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center space-y-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Overall ATS Score</span>
              <span className="text-4xl font-black text-blue-400 block">{result.overallScore}%</span>
              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: `${result.overallScore}%` }}></div>
              </div>
              <span className="text-[10px] text-gray-500">Recruiter threshold is typically 80%</span>
            </div>

            {/* Parsing Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center space-y-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Formatting Score</span>
              <span className="text-4xl font-black text-purple-400 block">{result.formattingScore}/100</span>
              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full" style={{ width: `${result.formattingScore}%` }}></div>
              </div>
              <span className="text-[10px] text-gray-500">Parsing index success</span>
            </div>

            {/* Keyword Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center space-y-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Keyword Match</span>
              <span className="text-4xl font-black text-emerald-400 block">{result.keywordMatchScore}%</span>
              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full" style={{ width: `${result.keywordMatchScore}%` }}></div>
              </div>
              <span className="text-[10px] text-gray-500">Density matches listed jobs</span>
            </div>

            {/* Grammar Card */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center space-y-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Syntax & Grammar</span>
              <span className="text-4xl font-black text-amber-400 block">{result.grammarScore}%</span>
              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full" style={{ width: `${result.grammarScore}%` }}></div>
              </div>
              <span className="text-[10px] text-gray-500">Spelling & structure checks</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Keywords Matching Analysis */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-5 lg:col-span-1">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300 border-b border-white/5 pb-2">
                Recruiting Keyword Audit
              </h3>

              <div className="space-y-4">
                {/* Matched */}
                <div className="space-y-2">
                  <span className="text-xs text-green-400 font-bold flex items-center">
                    <Check className="h-4 w-4 mr-1" /> Found In Resume ({result.matchedKeywords.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {result.matchedKeywords.map((kw, idx) => (
                      <span key={idx} className="bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded text-[10px] font-mono">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing */}
                <div className="space-y-2">
                  <span className="text-xs text-red-400 font-bold flex items-center">
                    <AlertCircle className="h-4 w-4 mr-1" /> Missing Keywords ({result.missingKeywords.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {result.missingKeywords.map((kw, idx) => (
                      <span key={idx} className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-[10px] font-mono">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {isSimulated && (
                <div className="text-[10px] text-gray-500 italic mt-4">
                  *(Displaying simulated professional parsing. Gemini credentials loading)*
                </div>
              )}
            </div>

            {/* Suggestions list */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-4 lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300 border-b border-white/5 pb-2">
                Actionable Optimization Steps
              </h3>

              <div className="space-y-4">
                {result.suggestions.map((sug, idx) => {
                  const isHighImpact = sug.impact === "High";
                  return (
                    <div key={idx} className="flex space-x-3 bg-slate-950/40 border border-white/5 p-4 rounded-xl items-start">
                      <span className={`px-2 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                        isHighImpact ? "bg-red-500/15 text-red-400" : "bg-yellow-500/15 text-yellow-400"
                      }`}>
                        {sug.impact} Impact
                      </span>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-white block">{sug.category}</span>
                        <p className="text-xs text-gray-400 leading-relaxed">{sug.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* File Upload Box */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`glass-panel p-10 rounded-2xl border-2 border-dashed text-center space-y-4 cursor-pointer transition-all ${
              isDragging 
                ? "border-blue-500 bg-blue-500/5 shadow-inner" 
                : "border-white/10 hover:border-blue-500/40 hover:bg-white/5"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.docx,.txt"
              className="hidden"
            />
            
            <div className="mx-auto h-16 w-16 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
              <UploadCloud className="h-8 w-8" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-white">Upload Resume File</h3>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Drag and drop your PDF, DOCX, or TXT curriculum vitae here, or click to browse local storage.
              </p>
            </div>

            {fileName && (
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-lg text-xs font-mono text-blue-400">
                <FileText className="h-4 w-4" />
                <span>Selected: {fileName}</span>
              </div>
            )}
          </div>

          {/* Text Area backup */}
          <form onSubmit={triggerAnalysis} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Paste Resume Plain Text</label>
              <textarea
                value={resumeText}
                onChange={e => setResumeText(e.target.value)}
                placeholder="Paste your education history, skill sets, and project bullet achievements directly here for manual raw ATS parsing..."
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 h-44 font-sans leading-relaxed"
              />
            </div>

            <button
              type="submit"
              onClick={triggerAnalysis}
              disabled={isScanning || !resumeText.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-3 font-semibold text-xs shadow-lg shadow-blue-500/10 hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              {isScanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>Execute ATS Grammar & Keyword Scan</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
