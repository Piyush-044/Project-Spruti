"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Mic, Send, Zap, Brain, MessageCircle } from "lucide-react";

interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

const PRESET_PROMPTS = [
  "What should I study today?",
  "Help me make a study plan",
  "I'm feeling unmotivated",
  "Explain SQL joins to me",
];

export default function AIOrb() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      role: "assistant",
      content: "Hi! I'm SPURTI, your AI learning companion. I'm here to help you stay motivated, plan your studies, and achieve your goals. What can I help you with today? 🌟",
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const orbRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (chatEndRef.current && isOpen) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendMessage = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;

    setMessages(prev => [...prev, { role: "user", content: msg }]);
    setInput("");
    setIsThinking(true);

    // Simulate AI response (replace with actual Gemini API call)
    setTimeout(() => {
      const responses: Record<string, string> = {
        "what should i study today": "Based on your current progress, I recommend focusing on **SQL Joins** today. You've been making great progress on database concepts, and mastering joins will unlock a whole new level of data manipulation! Your 15-day streak is on the line — one focused session is all it takes. 🔥",
        "help me make a study plan": "Here's your personalized study plan for today:\n\n🌅 **Morning (9-11am)**: Review SQL concepts (easy warm-up)\n☀️ **Afternoon (2-4pm)**: Practice exercises & quizzes\n🌆 **Evening (6-7pm)**: Revision & flashcards\n🌙 **Night (9-9:30pm)**: Reflection journal\n\nShall I add this to your calendar?",
        "i'm feeling unmotivated": "I hear you — everyone feels this way sometimes. 💙 Here's what I want you to know: you've already completed **18%** more this week than last week. That's real progress!\n\nLet's start small: just **5 minutes** of review. Often, starting is the hardest part. And remember — your AI Twin is cheering you on! 🌟",
        "explain sql joins to me": "SQL Joins let you combine data from multiple tables! Here's a quick overview:\n\n• **INNER JOIN** — Only matching rows from both tables\n• **LEFT JOIN** — All rows from left, matching from right\n• **RIGHT JOIN** — All rows from right, matching from left\n• **FULL JOIN** — All rows from both tables\n\nWant me to generate practice questions for you? 📚",
      };

      const lowerMsg = msg.toLowerCase();
      let response = "That's a great question! I'm analyzing your learning profile to give you the most personalized answer. Based on your progress, I'd suggest focusing on consistent practice sessions. Remember — small daily improvements compound into extraordinary results! 💪\n\nIs there anything specific about this topic you'd like to explore deeper?";

      for (const [key, val] of Object.entries(responses)) {
        if (lowerMsg.includes(key.split(" ")[0]) || lowerMsg.includes(key)) {
          response = val;
          break;
        }
      }

      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsThinking(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* The AI Orb */}
      <motion.div
        ref={orbRef}
        className="fixed bottom-8 right-8 z-50 cursor-pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsOpen(true)}
        data-cursor-hover
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Orb body */}
        <motion.div
          className="relative w-16 h-16 rounded-full m-0.5"
          style={{
            background: "radial-gradient(circle at 30% 30%, rgba(139,92,246,0.9), rgba(59,130,246,0.7) 40%, rgba(6,182,212,0.5) 70%)",
            boxShadow: "0 0 40px rgba(139,92,246,0.6), 0 0 80px rgba(59,130,246,0.3), inset 0 0 20px rgba(255,255,255,0.15)",
          }}
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 40px rgba(139,92,246,0.6), 0 0 80px rgba(59,130,246,0.3)",
              "0 0 60px rgba(139,92,246,0.9), 0 0 120px rgba(59,130,246,0.5)",
              "0 0 40px rgba(139,92,246,0.6), 0 0 80px rgba(59,130,246,0.3)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Glass reflection */}
          <div
            className="absolute top-2 left-2 w-6 h-4 rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.8), transparent)" }}
          />
          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </motion.div>

        {/* Particle effects */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981", "#f43f5e", "#f97316"][i],
              top: "50%",
              left: "50%",
            }}
            animate={{
              x: Math.cos((i / 6) * Math.PI * 2) * (isHovered ? 40 : 30),
              y: Math.sin((i / 6) * Math.PI * 2) * (isHovered ? 40 : 30),
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Tooltip */}
        <AnimatePresence>
          {isHovered && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap glass-card px-4 py-2 text-sm font-medium"
            >
              <span className="gradient-text">Talk to SPURTI AI</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-28 right-8 z-50 w-96 h-[560px] glass-card flex flex-col overflow-hidden"
            style={{ border: "1px solid rgba(59,130,246,0.2)" }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 p-4 border-b"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
                  boxShadow: "0 0 20px rgba(139,92,246,0.4)",
                }}
              >
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm gradient-text font-display">SPURTI AI</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-white/40">Online · Learning Mode</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
                data-cursor-hover
              >
                <X className="w-4 h-4 text-white/60" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center mr-2 flex-shrink-0 mt-1"
                      style={{ background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))" }}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white"
                        : "glass text-white/90"
                    }`}
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Thinking animation */}
              {isThinking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center mr-2 flex-shrink-0"
                    style={{ background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))" }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="glass px-4 py-3 rounded-2xl">
                    <div className="voice-wave">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{ animationDelay: `${i * 0.15}s`, height: "8px" }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Preset prompts */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {PRESET_PROMPTS.map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => sendMessage(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full glass hover:border-blue-500/40 transition-all"
                    style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                    data-cursor-hover
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div
              className="p-4 border-t flex items-center gap-2"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <button
                onClick={() => setIsListening(!isListening)}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isListening
                    ? "bg-rose-500/20 border-rose-500/40 animate-pulse"
                    : "glass hover:bg-white/10"
                }`}
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                data-cursor-hover
              >
                <Mic className={`w-4 h-4 ${isListening ? "text-rose-400" : "text-white/60"}`} />
              </button>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask SPURTI AI anything..."
                className="flex-1 bg-transparent text-sm text-inherit placeholder-white/30 outline-none"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
                style={{
                  background: input.trim()
                    ? "linear-gradient(135deg, #3b82f6, #8b5cf6)"
                    : "rgba(255,255,255,0.05)",
                }}
                data-cursor-hover
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
