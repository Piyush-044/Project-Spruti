"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, Send, Mic, Heart, Shield, Award } from "lucide-react";

export default function AICoachPageContent() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am your dedicated SPURTI AI Coach. I'm reviewing your active metrics. Today we have a high Focus Energy level of 92%. Let's write down your goals or ask any concepts you're currently working through! 🧠" }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: "user", content: input }]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I've analyzed your question. As your coach, my suggestion is to practice coding schemas directly. Let's do 10 minutes of active SQL queries. Small consistent habits build mastery! 🚀"
      }]);
      setIsThinking(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">AI Coach Command Center</h1>
        <p className="text-white/40">Engage with your proactive learning mentor</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left pane: Stats */}
        <div className="space-y-4">
          <div className="glass-card p-5" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
            <p className="font-semibold text-white text-sm mb-3">Coach Status</p>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-white/60">Monitoring Active Learning Twin</span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/30">Burnout Risk</span>
                <span className="text-emerald-400 font-semibold">Low</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/30">Weekly Consistency</span>
                <span className="text-purple-400 font-semibold">Excellent</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white text-sm mb-3">Coach Achievements</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <span>🛡️</span>
                <span className="text-white/60">Burnout Guard Active</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span>🎯</span>
                <span className="text-white/60">Daily Milestones Synced</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chat box */}
        <div className="lg:col-span-2 glass-card p-6 flex flex-col h-[500px]" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === "user" ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white" : "glass text-white/90"
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="glass px-4 py-3 rounded-2xl">
                  <div className="voice-wave">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Ask your AI Coach..."
              className="flex-1 bg-transparent text-sm text-white placeholder-white/20 outline-none"
            />
            <button
              onClick={handleSend}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"
              data-cursor-hover
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
