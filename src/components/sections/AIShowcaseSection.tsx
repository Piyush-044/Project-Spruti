"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Brain, Zap, Heart, Target, Calendar, BarChart2, Sparkles } from "lucide-react";

const AI_MODULES = [
  {
    id: "motivation",
    icon: Zap,
    title: "Motivation Engine",
    description: "Generates daily personalized motivation based on your actual progress — never random quotes.",
    preview: "\"You've improved 18% this week. Today, finishing that SQL module will push you to Level 7. You're so close! 🎯\"",
    color: "#3b82f6",
  },
  {
    id: "burnout",
    icon: Heart,
    title: "Burnout Detector",
    description: "Continuously monitors 12 behavioral signals to detect burnout risk before it's too late.",
    preview: "Low Risk 🟢 — Your energy levels are stable. Keep up the great work! Next check: tomorrow morning.",
    color: "#f43f5e",
  },
  {
    id: "planner",
    icon: Calendar,
    title: "Study Planner",
    description: "AI creates and adapts your daily schedule in real-time. Skipped a task? It reorganizes — no guilt.",
    preview: "📅 Today's Plan: 9am SQL (30min) → 2pm React Practice → 6pm Reflection. Adjusted for your evening meeting.",
    color: "#8b5cf6",
  },
  {
    id: "twin",
    icon: Brain,
    title: "Learning Twin",
    description: "Your digital AI avatar that evolves as you grow — from quiet and dim to glowing and legendary.",
    preview: "✨ Your Twin just unlocked 'Confidence Boost'! Keep your 15-day streak to evolve to Gold status.",
    color: "#f97316",
  },
  {
    id: "coach",
    icon: Target,
    title: "Career Coach",
    description: "Tell AI your dream company. It builds a complete roadmap with skills, projects, and timelines.",
    preview: "🎯 Goal: Google SWE → Roadmap: DSA (6 weeks) → System Design (4 weeks) → Mock Interviews (2 weeks)",
    color: "#06b6d4",
  },
  {
    id: "analytics",
    icon: BarChart2,
    title: "Performance Predictor",
    description: "Predicts your exam performance and identifies weak topics before the exam, not after.",
    preview: "📊 SQL Exam in 5 days: Predicted Score 78%. Focus on Normalization (45% accuracy) to improve to 90%+.",
    color: "#10b981",
  },
];

export default function AIShowcaseSection() {
  const [activeModule, setActiveModule] = useState(AI_MODULES[0]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ai" className="section-padding relative z-10">
      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          ref={ref}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ border: "1px solid rgba(139,92,246,0.2)" }}
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">AI Ecosystem</span>
          </div>
          <h2
            className="font-display font-black text-white mb-4"
            style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}
          >
            One AI Brain.{" "}
            <span className="gradient-text">Six Specialized Modules.</span>
          </h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto">
            Not just a chatbot. A complete AI operating system where every module communicates,
            learns from you, and works together to ensure your success.
          </p>
        </motion.div>

        {/* Interactive showcase */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Module list */}
          <div className="space-y-2">
            {AI_MODULES.map((module, i) => (
              <motion.button
                key={module.id}
                onClick={() => setActiveModule(module)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left ${
                  activeModule.id === module.id
                    ? "glass"
                    : "hover:bg-white/03"
                }`}
                style={{
                  border: activeModule.id === module.id
                    ? `1px solid ${module.color}30`
                    : "1px solid transparent",
                  background: activeModule.id === module.id
                    ? `${module.color}08`
                    : undefined,
                }}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                data-cursor-hover
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: activeModule.id === module.id ? `${module.color}20` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${activeModule.id === module.id ? module.color + "30" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  <module.icon className="w-5 h-5" style={{ color: activeModule.id === module.id ? module.color : "rgba(255,255,255,0.4)" }} />
                </div>
                <div>
                  <p className={`font-semibold text-sm ${activeModule.id === module.id ? "text-white" : "text-white/50"}`}>
                    {module.title}
                  </p>
                  <p className="text-white/30 text-xs mt-0.5 line-clamp-1">{module.description}</p>
                </div>
                {activeModule.id === module.id && (
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: module.color }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Right: Active module preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="glass-card p-8 sticky top-28"
                style={{
                  border: `1px solid ${activeModule.color}20`,
                  boxShadow: `0 0 40px ${activeModule.color}08`,
                }}
              >
                {/* Module header */}
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${activeModule.color}15`,
                      border: `1px solid ${activeModule.color}30`,
                      boxShadow: `0 0 20px ${activeModule.color}20`,
                    }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <activeModule.icon className="w-7 h-7" style={{ color: activeModule.color }} />
                  </motion.div>
                  <div>
                    <h3 className="font-display font-bold text-white text-xl">{activeModule.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-emerald-400">Active · Learning from you</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/55 leading-relaxed mb-8">{activeModule.description}</p>

                {/* Live preview */}
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: `${activeModule.color}06`,
                    border: `1px solid ${activeModule.color}15`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: `${activeModule.color}20` }}
                    >
                      <Sparkles className="w-3 h-3" style={{ color: activeModule.color }} />
                    </div>
                    <span className="text-xs font-medium" style={{ color: activeModule.color }}>
                      AI Response Preview
                    </span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{activeModule.preview}</p>
                </div>

                {/* Confidence indicator */}
                <div className="mt-6 flex items-center justify-between text-xs">
                  <span className="text-white/30">AI Confidence</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 rounded-full bg-white/08 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: "94%", background: `linear-gradient(to right, ${activeModule.color}, ${activeModule.color}aa)` }}
                      />
                    </div>
                    <span style={{ color: activeModule.color }}>94%</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
