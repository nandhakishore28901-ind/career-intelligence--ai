import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Sparkles, Shield, User, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export default function AuthPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"login" | "signup" | "forgot">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "nandhakishore28901@gmail.com", // Default from metadata
    password: "••••••••",
    agree: true
  });
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setIsLoading(false);
      if (activeTab === "forgot") {
        alert("A password reset token has been dispatched to: " + formData.email);
        setActiveTab("login");
      } else {
        // Mock successful login/signup, proceed to dashboard
        navigate("/dashboard");
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#030712] text-white p-6 overflow-hidden">
      {/* Decorative backdrop blobs */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 glow-blue"></div>
      <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-purple-500/10 glow-purple"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative"
      >
        {/* Logo Header */}
        <div className="flex flex-col items-center mb-8 text-center space-y-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Career Intelligence AI
          </h2>
          <p className="text-xs text-gray-400 uppercase tracking-widest">
            {activeTab === "login" && "Authorize Candidate Profile"}
            {activeTab === "signup" && "Register Career Data Node"}
            {activeTab === "forgot" && "Recover Security Credentials"}
          </p>
        </div>

        {/* Tab Toggle (Hidden for forgot password) */}
        {activeTab !== "forgot" && (
          <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-1 rounded-xl border border-white/5 mb-6">
            <button
              onClick={() => setActiveTab("login")}
              className={`py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "login"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "signup"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === "signup" && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-500" />
                <input
                  type="text"
                  required
                  placeholder="Candidate Name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-500" />
              <input
                type="email"
                required
                placeholder="nandha@university.edu"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>
          </div>

          {activeTab !== "forgot" && (
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Access Token / Password</label>
                {activeTab === "login" && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("forgot")}
                    className="text-xs text-blue-400 hover:underline"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Secret Code"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-slate-950/40 border border-white/10 rounded-xl py-3 pl-11 pr-11 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {activeTab === "signup" && (
            <div className="flex items-start space-x-2 pt-1">
              <input
                type="checkbox"
                id="agree"
                checked={formData.agree}
                onChange={e => setFormData({ ...formData, agree: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-white/10 bg-slate-950/40 text-blue-600 focus:ring-0"
              />
              <label htmlFor="agree" className="text-xs text-gray-400 leading-normal select-none">
                I authorize Career Intelligence AI to index and analyze my student profile against big data collections.
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-3 font-semibold text-sm shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
            ) : (
              <span>
                {activeTab === "login" && "Sign In to Control Room"}
                {activeTab === "signup" && "Register Career profile"}
                {activeTab === "forgot" && "Send Recovery Code"}
              </span>
            )}
          </button>
        </form>

        {activeTab === "forgot" && (
          <div className="text-center mt-6">
            <button
              onClick={() => setActiveTab("login")}
              className="text-xs text-gray-400 hover:text-white hover:underline"
            >
              Back to Sign In
            </button>
          </div>
        )}

        {/* Informational warning */}
        <div className="mt-8 flex items-center space-x-2.5 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-3.5">
          <Shield className="h-5 w-5 text-yellow-500 flex-shrink-0" />
          <p className="text-[10px] text-yellow-500/80 leading-normal">
            <strong>Simulation Access Mode:</strong> Any simulated email and credentials will be authorized successfully for educational assessment.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
