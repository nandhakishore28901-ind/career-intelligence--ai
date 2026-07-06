import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, Send, Loader2, Bot, User, Trash2, ArrowRightLeft, HelpCircle } from "lucide-react";
import { chatWithAI, fetchStudentProfile } from "../services/api";
import { ChatMessage, StudentProfile } from "../types";

export default function CareerAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Hello! I am your **Career Intelligence AI Advisor** powered by Gemini. I can assist you with:\n\n* 📝 **Resume Audits** to beat ATS parsers\n* 🤝 **Interactive Mock Interviews** tailored for specific tech companies\n* 📈 **Salary Optimization & Negotiation** tactics\n* 🗺️ **Personalized Skill Roadmaps** (Python, RAPIDS, PyTorch)\n\nWhat can we optimize for your career today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested prompt templates
  const starterPills = [
    { label: "📝 Resume Review", prompt: "Could you review my current tech skills and suggest what keywords I should add to my resume to stand out?" },
    { label: "🤝 Mock Interview", prompt: "I am preparing for an AI Developer interview. Ask me some technical questions regarding high-performance python databases." },
    { label: "📈 Salary Optimization", prompt: "What is the expected starting salary for an entry-level Machine Learning Engineer with knowledge of NVIDIA GPUs?" },
    { label: "🗺️ Skill Roadmap", prompt: "Design a step-by-step 4-week roadmap to learn GPU-accelerated computing with NVIDIA RAPIDS cuDF." }
  ];

  useEffect(() => {
    fetchStudentProfile().then(p => setProfile(p)).catch(err => console.error(err));
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // Map structures
      const apiMessages = [...messages, userMsg].map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await chatWithAI(apiMessages, profile);
      
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-bot`,
        role: "model",
        text: res.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: "model",
        text: "I apologize, but we've experienced a system connection gap. Please try again in a moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to purge current chat history?")) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          text: "Chat history purged. Ready for your next career optimization run!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto flex flex-col h-[calc(100vh-140px)] gap-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-4">
        <div className="flex items-center space-x-2">
          <Bot className="h-6 w-6 text-blue-400" />
          <div>
            <h2 className="font-display text-lg font-bold">Career Coach AI (Gemini)</h2>
            <p className="text-xs text-gray-400">Personalized learning roadmaps, resume audits, and mock interview drills.</p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center space-x-1 text-xs border border-white/10 rounded-lg px-2.5 py-1.5 bg-white/5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Purge History</span>
        </button>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 bg-slate-950/20 rounded-2xl p-4 border border-white/5">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 max-w-[85%] ${m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            {/* Avatar */}
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${
              m.role === "user" 
                ? "bg-purple-500/15 border-purple-500/20 text-purple-400" 
                : "bg-blue-500/15 border-blue-500/20 text-blue-400"
            }`}>
              {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Bubble */}
            <div className="space-y-1">
              <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none"
                  : "bg-slate-900/60 border border-white/5 text-gray-200 rounded-tl-none"
              }`}>
                {m.text}
              </div>
              <span className={`text-[9px] text-gray-500 block ${m.role === "user" ? "text-right" : "text-left"}`}>
                {m.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 mr-auto max-w-[80%] items-center">
            <div className="h-8 w-8 rounded-lg bg-blue-500/15 border border-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex items-center space-x-2 bg-slate-900/60 border border-white/5 p-4 rounded-2xl rounded-tl-none text-xs text-gray-400 font-mono">
              <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
              <span>GEMINI IS SYNTHESIZING RECOMMENDATION...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      {messages.length === 1 && !isLoading && (
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Pick a Core Career Drill:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {starterPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(pill.prompt)}
                className="text-left px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all text-xs text-gray-300 font-medium hover:text-white cursor-pointer"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="flex gap-2 bg-slate-950/60 border border-white/10 rounded-2xl p-2.5 items-center"
      >
        <input
          type="text"
          disabled={isLoading}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask about resume keywords, mock interviews, salary ranges, and technical certifications..."
          className="flex-1 bg-transparent border-0 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-0 px-3 py-2"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-[1.02] active:scale-[0.98] text-white shadow-md disabled:opacity-50 cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
