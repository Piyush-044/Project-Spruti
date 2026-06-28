"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Sparkles, AlertCircle, Plus, Brain, Trash2, ArrowRight } from "lucide-react";

interface ScheduleItem {
  id: number;
  time: string;
  task: string;
  category: "Morning" | "Afternoon" | "Evening" | "Night";
  duration: string;
  color: string;
  done: boolean;
}

const INITIAL_SCHEDULE: ScheduleItem[] = [
  { id: 1, time: "09:00 AM", task: "SQL Basics Practice Questions", category: "Morning", duration: "45 min", color: "#3b82f6", done: true },
  { id: 2, time: "11:30 AM", task: "React Hooks Video Lectures", category: "Morning", duration: "60 min", color: "#8b5cf6", done: true },
  { id: 3, time: "02:00 PM", task: "Mock Quiz - Database Joins", category: "Afternoon", duration: "30 min", color: "#06b6d4", done: false },
  { id: 4, time: "05:30 PM", task: "Group DSA Coding Challenge", category: "Evening", duration: "90 min", color: "#10b981", done: false },
  { id: 5, time: "09:00 PM", task: "Reflect & Log Mood", category: "Night", duration: "15 min", color: "#ec4899", done: false },
];

export default function PlannerContent() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>(INITIAL_SCHEDULE);
  const [isAdapting, setIsAdapting] = useState(false);
  const [advice, setAdvice] = useState("Your schedule is currently optimized for your high-focus morning window.");

  const toggleTask = (id: number) => {
    setSchedule(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const adaptPlanner = () => {
    setIsAdapting(true);
    setTimeout(() => {
      // Reorganize: move undone tasks forward and suggest lighter load
      setSchedule(prev => {
        const sorted = [...prev];
        const active = sorted.find(t => !t.done);
        if (active) {
          active.task = "🔥 Adjusted: Lighter " + active.task;
        }
        return sorted;
      });
      setAdvice("AI detected that you missed your afternoon quiz. I've re-adjusted your evening slot to include a quick revision before the challenge!");
      setIsAdapting(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display font-black text-2xl text-white mb-1">AI Study Planner</h1>
          <p className="text-white/40">Intelligently reorganizes daily learning schedules</p>
        </div>
        <button
          onClick={adaptPlanner}
          disabled={isAdapting}
          className="btn-primary flex items-center gap-2 text-sm"
          data-cursor-hover
        >
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          {isAdapting ? "Reorganizing..." : "Adapt Schedule"}
        </button>
      </div>

      {/* AI Advice Panel */}
      <div className="glass-card p-5 flex items-start gap-4" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
          <Brain className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <p className="text-xs text-purple-400 font-semibold mb-1">💡 Smart Suggestion</p>
          <p className="text-sm text-white/70 leading-relaxed">{advice}</p>
        </div>
      </div>

      {/* Schedule timeline */}
      <div className="space-y-4">
        {schedule.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5 flex items-center justify-between flex-wrap gap-4 transition-all"
            style={{
              border: item.done ? "1px solid rgba(16,185,129,0.15)" : "1px solid rgba(255,255,255,0.06)",
              background: item.done ? "rgba(16,185,129,0.02)" : "rgba(255,255,255,0.02)",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs"
                style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}25` }}
              >
                {item.category[0]}
              </div>
              <div>
                <p className={`font-semibold text-sm ${item.done ? "text-white/40 line-through" : "text-white"}`}>
                  {item.task}
                </p>
                <div className="flex items-center gap-3 mt-1 text-xs text-white/30">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {item.time} ({item.duration})
                  </span>
                  <span>●</span>
                  <span style={{ color: item.color }}>{item.category}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleTask(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  item.done
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "glass border-white/05 text-white/60 hover:text-white"
                }`}
                data-cursor-hover
              >
                {item.done ? "✓ Completed" : "Mark Done"}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
