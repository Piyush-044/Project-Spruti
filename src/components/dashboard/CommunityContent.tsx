"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Sparkles, MessageSquare, Flame, Star, Send } from "lucide-react";

const MEMBERS = [
  { name: "Aman Verma", active: true, streak: 12, match: "94% Match" },
  { name: "Priya Singh", active: true, streak: 8, match: "88% Match" },
  { name: "Riya Patel", active: false, streak: 5, match: "82% Match" }
];

const DISCUSSIONS = [
  { author: "Arjun Mehta", topic: "Struggling with Third Normal Form (3NF)", replies: 5 },
  { author: "Sneha Patel", topic: "React Context vs Redux performance tips", replies: 12 }
];

export default function CommunityContent() {
  const [messages, setMessages] = useState([
    { author: "SPURTI AI", text: "Match found: Aman Verma is also studying SQL Joins today! Click message below to connect." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { author: "You", text: input }]);
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Community Center</h1>
        <p className="text-white/40">Collaborate with study buddies and join peer discussions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Buddies */}
        <div className="space-y-4">
          <div className="glass-card p-5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white text-sm mb-3">Suggested Study Buddies</p>
            <div className="space-y-3">
              {MEMBERS.map(m => (
                <div key={m.name} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/02 border border-white/04">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold text-xs">
                    {m.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white">{m.name}</p>
                    <p className="text-[10px] text-white/30">{m.streak}🔥 Streak</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                    {m.match}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Group Chat */}
        <div className="lg:col-span-2 glass-card p-5 flex flex-col h-[400px]" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
          <p className="font-semibold text-white text-sm mb-3">Group Chat: SQL Study Cohort</p>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.author === "You" ? "items-end" : "items-start"}`}>
                <span className="text-[10px] text-white/35 mb-0.5">{m.author}</span>
                <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs ${
                  m.author === "You" ? "bg-gradient-to-br from-blue-600 to-purple-600 text-white" : "glass text-white/80"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Send message to group..."
              className="flex-1 bg-transparent text-xs text-inherit placeholder-white/20 outline-none"
            />
            <button
              onClick={handleSend}
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"
              data-cursor-hover
            >
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
