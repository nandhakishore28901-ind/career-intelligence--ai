import { useState, useEffect } from "react";
import { HashRouter as Router, Routes, Route, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Bot, Briefcase, Target, FileText, LineChart, Layers,
  ShieldAlert, LogOut, Menu, X, Sparkles, User, Bell, ChevronDown
} from "lucide-react";

// Page Imports
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import CareerAssistantPage from "./pages/CareerAssistantPage";
import JobRecommendationsPage from "./pages/JobRecommendationsPage";
import SkillGapPage from "./pages/SkillGapPage";
import ResumeAnalyzerPage from "./pages/ResumeAnalyzerPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

function NavigationLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Hide global navigation on Landing Page (/) and Auth Page (/auth)
  const isMarketingPage = location.pathname === "/" || location.pathname === "/auth";

  const navItems = [
    { path: "/dashboard", label: "Dashboard Cockpit", icon: LayoutDashboard },
    { path: "/chat", label: "AI Career Coach", icon: Bot },
    { path: "/jobs", label: "Job Matches", icon: Briefcase },
    { path: "/gaps", label: "Skill Gap Analyzer", icon: Target },
    { path: "/resume", label: "ATS Resume Analyzer", icon: FileText },
    { path: "/analytics", label: "Pipeline Analytics", icon: LineChart },
    { path: "/architecture", label: "System Architecture", icon: Layers },
    { path: "/admin", label: "Admin Controls", icon: ShieldAlert },
  ];

  if (isMarketingPage) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#030712] text-white">
      {/* Sidebar - Desktop Layout */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-slate-950/45 p-6 space-y-8 flex-shrink-0">
        {/* Brand Header */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-purple-600 shadow-lg shadow-blue-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Career Intel
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all border ${
                    isActive
                      ? "bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-inner"
                      : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5 flex-shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sign Out link */}
        <div className="pt-4 border-t border-white/5">
          <button
            onClick={() => {
              if (window.confirm("Disconnect active career analytics session?")) {
                navigate("/");
              }
            }}
            className="w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-xs font-semibold text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent transition-all cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Sign Out Control</span>
          </button>
        </div>
      </aside>

      {/* Mobile Burger Sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden bg-slate-950/80 backdrop-blur-md">
          <div className="w-64 bg-slate-950 p-6 flex flex-col justify-between border-r border-white/10 animate-slide-right">
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-display font-bold text-sm bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Career Intel
                  </span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="h-5 w-5 text-gray-400 hover:text-white" />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-3.5 py-3 rounded-xl text-xs font-semibold transition-all border ${
                          isActive
                            ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                            : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                        }`
                      }
                    >
                      <Icon className="h-4.5 w-4.5" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-white/5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/");
                }}
                className="w-full flex items-center space-x-3 px-3.5 py-3 rounded-xl text-xs font-semibold text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Panel Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Utility Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-[#030712]/80 backdrop-blur-md px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-gray-400 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span>HOST NODE: US_WEST_1</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 relative">
            {/* Notification alert */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl border border-white/5 bg-slate-900/30 text-gray-400 hover:text-white hover:bg-slate-900/50 transition-all cursor-pointer"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-purple-500"></span>
              </button>

              {/* Notification Popover Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2.5 w-80 bg-[#0c101d] border border-white/10 rounded-2xl shadow-2xl p-4 space-y-3 z-50 text-xs">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-bold text-white uppercase tracking-wider text-[10px]">Active Notifications</span>
                    <button onClick={() => setNotificationsOpen(false)} className="text-gray-500 hover:text-white">×</button>
                  </div>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    <div className="bg-blue-500/5 p-2 rounded border border-blue-500/10 space-y-1">
                      <span className="font-bold text-blue-400 block text-[10px]">GPU Match Pipeline Optimized</span>
                      <p className="text-gray-400 text-[9px] leading-normal">Your Profile match has been evaluated against 1,000 active listings.</p>
                    </div>
                    <div className="bg-purple-500/5 p-2 rounded border border-purple-500/10 space-y-1">
                      <span className="font-bold text-purple-400 block text-[10px]">Gemini Resume Audit Complete</span>
                      <p className="text-gray-400 text-[9px] leading-normal">Overall score verified at 84/100. Enhance further via custom suggestions.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile widget */}
            <div className="flex items-center space-x-2.5 bg-slate-950/40 border border-white/5 px-3 py-1.5 rounded-xl">
              <div className="h-6 w-6 rounded-md bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-xs font-mono">
                NK
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-xs font-bold text-white block leading-tight">Nandha Kishore</span>
                <span className="text-[9px] text-gray-500 block leading-tight">nandhakishore28901@gmail.com</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Canvas Body */}
        <main className="flex-1 overflow-y-auto bg-[#030712] relative">
          {/* Faint ambient layout shapes */}
          <div className="absolute top-10 left-10 h-64 w-64 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
          <div className="absolute bottom-10 right-10 h-64 w-64 bg-purple-600/5 blur-3xl rounded-full -z-10"></div>

          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/chat" element={<CareerAssistantPage />} />
            <Route path="/jobs" element={<JobRecommendationsPage />} />
            <Route path="/gaps" element={<SkillGapPage />} />
            <Route path="/resume" element={<ResumeAnalyzerPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <NavigationLayout />
    </Router>
  );
}
