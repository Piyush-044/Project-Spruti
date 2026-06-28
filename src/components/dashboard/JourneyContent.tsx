"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin, CheckCircle2, Circle, Trophy } from "lucide-react";

const MILESTONES = [
  { id: 1, title: "Enrollment & Onboarding", desc: "Joined SPURTI AI and set up learning profile.", status: "completed", date: "Dec 1, 2024", xp: "+100 XP" },
  { id: 2, title: "First Focused Study Session", desc: "Completed a 25-minute Pomodoro focus session.", status: "completed", date: "Dec 3, 2024", xp: "+150 XP" },
  { id: 3, title: "10-Day Streak Milestone", desc: "Maintained learning consistency for 10 straight days.", status: "completed", date: "Dec 10, 2024", xp: "+300 XP" },
  { id: 4, title: "Mid-Journey Evaluation", desc: "Completed the SQL Fundamentals progress assessment.", status: "active", date: "In Progress", xp: "+250 XP" },
  { id: 5, title: "Final Project Delivery", desc: "Build a complete real-world database schema project.", status: "upcoming", date: "Target: Jan 10, 2025", xp: "+500 XP" },
  { id: 6, title: "Certification & Evolved Avatar", desc: "Evolve your AI Twin to final legendary stage and share certificate.", status: "upcoming", date: "Target: Jan 15, 2025", xp: "+1000 XP" },
];

export default function JourneyPageContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Learning Journey</h1>
        <p className="text-white/40">Trace your path, hit milestones, and evolve your learning twin</p>
      </div>

      <div className="glass-card p-8 relative overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
        {/* Connection line */}
        <div className="absolute left-12 top-20 bottom-20 w-0.5 bg-white/05">
          <div className="h-2/3 w-full bg-gradient-to-b from-blue-500 to-purple-500" />
        </div>

        <div className="space-y-12 relative">
          {MILESTONES.map((milestone, i) => (
            <motion.div
              key={milestone.id}
              className="flex items-start gap-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Milestone Icon Indicator */}
              <div className="relative z-10">
                {milestone.status === "completed" ? (
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                ) : milestone.status === "active" ? (
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 border-2 border-blue-500 flex items-center justify-center text-blue-400 animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                    <MapPin className="w-5 h-5" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-white/05 border-2 border-white/10 flex items-center justify-center text-white/30">
                    <Circle className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* Milestone Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 justify-between flex-wrap">
                  <h3 className={`font-semibold text-base ${milestone.status === "completed" ? "text-white/80" : "text-white"}`}>
                    {milestone.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/30">{milestone.date}</span>
                    <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-purple-500/10 border border-purple-500/20 text-purple-400">
                      {milestone.xp}
                    </span>
                  </div>
                </div>
                <p className="text-white/40 text-sm mt-1 max-w-xl">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
