"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain, Zap, Shield, BookOpen, Calendar, BarChart2, Target, Heart,
  Mic, Trophy, Map, Users, Star, Lightbulb, Clock, TrendingUp
} from "lucide-react";

const FEATURES = [
  {
    id: "ai-coach",
    icon: Brain,
    title: "AI Coach",
    description: "Your personal AI mentor that understands your learning style, tracks your progress, and gives real-time guidance.",
    color: "#3b82f6",
    size: "large",
    col: "col-span-4",
    row: "row-span-2",
  },
  {
    id: "learning-energy",
    icon: Zap,
    title: "Learning Energy",
    description: "A futuristic energy reactor that visualizes your study momentum across consistency, focus, and confidence.",
    color: "#f97316",
    size: "medium",
    col: "col-span-4",
    row: "row-span-1",
  },
  {
    id: "gamification",
    icon: Trophy,
    title: "Gamification",
    description: "XP, levels, badges, and leaderboards make learning feel like an adventure.",
    color: "#f59e0b",
    size: "medium",
    col: "col-span-4",
    row: "row-span-1",
  },
  {
    id: "study-planner",
    icon: Calendar,
    title: "AI Study Planner",
    description: "Automatically generates and adapts your daily study schedule. Never feel lost again.",
    color: "#8b5cf6",
    size: "medium",
    col: "col-span-3",
    row: "row-span-1",
  },
  {
    id: "burnout",
    icon: Shield,
    title: "Burnout Detection",
    description: "AI monitors your patterns and steps in before you burn out — with care, not warnings.",
    color: "#f43f5e",
    size: "medium",
    col: "col-span-3",
    row: "row-span-1",
  },
  {
    id: "teacher-analytics",
    icon: BarChart2,
    title: "Teacher Analytics",
    description: "Teachers get an AI Mission Control with deep insights into every student's journey.",
    color: "#06b6d4",
    size: "medium",
    col: "col-span-3",
    row: "row-span-1",
  },
  {
    id: "recovery",
    icon: Target,
    title: "Recovery Missions",
    description: "Fell behind? SPURTI AI launches a personalized recovery plan to get you back on track — gently.",
    color: "#10b981",
    size: "medium",
    col: "col-span-4",
    row: "row-span-1",
  },
  {
    id: "mood",
    icon: Heart,
    title: "Mood Tracking",
    description: "Dashboard atmosphere adapts to your mood. Stressed? Calming purple. Focused? Cool blue.",
    color: "#ec4899",
    size: "small",
    col: "col-span-3",
    row: "row-span-1",
  },
  {
    id: "voice",
    icon: Mic,
    title: "Voice Assistant",
    description: "Just talk. 'I'm tired' or 'I failed my quiz' — SPURTI AI understands and responds naturally.",
    color: "#a78bfa",
    size: "small",
    col: "col-span-3",
    row: "row-span-1",
  },
  {
    id: "achievements",
    icon: Star,
    title: "Achievement Gallery",
    description: "A premium trophy room with 3D animated badges that tell the story of your learning journey.",
    color: "#fbbf24",
    size: "small",
    col: "col-span-3",
    row: "row-span-1",
  },
];

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={`bento-item ${feature.col} ${feature.row} p-6 group relative overflow-hidden`}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -4 }}
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${feature.color}10 0%, transparent 70%)`,
        }}
      />

      {/* Gradient border on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.5rem]"
        style={{
          background: `linear-gradient(135deg, ${feature.color}20, transparent, ${feature.color}10)`,
          padding: "1px",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Icon */}
      <motion.div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
        style={{
          background: `${feature.color}15`,
          border: `1px solid ${feature.color}25`,
        }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        <h3
          className="font-display font-bold text-lg mb-2 group-hover:text-white transition-colors"
          style={{ color: "rgba(255,255,255,0.9)" }}
        >
          {feature.title}
        </h3>
        <p className="text-white/45 text-sm leading-relaxed">{feature.description}</p>
      </div>

      {/* Large icon watermark for big cards */}
      {feature.size === "large" && (
        <feature.icon
          className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity"
          style={{ width: "80px", height: "80px", color: feature.color }}
        />
      )}
    </motion.div>
  );
}

export default function FeaturesSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="section-padding relative z-10">
      <div className="section-container">

        {/* Section header */}
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ border: "1px solid rgba(139,92,246,0.2)" }}
          >
            <Lightbulb className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">AI-Powered Features</span>
          </div>
          <h2 className="font-display font-black gradient-text mb-4" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}>
            Everything You Need to Succeed
          </h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
            Not just features. An entire AI ecosystem designed to make every student feel
            supported, motivated, and unstoppable.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
