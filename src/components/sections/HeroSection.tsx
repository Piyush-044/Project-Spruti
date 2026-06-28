"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Play, Users, BookOpen, Clock, Zap, Sparkles, Star,
  TrendingUp, Brain, Target
} from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const STATS = [
  { value: 500, suffix: "K+", label: "Students Motivated", icon: Users, color: "#3b82f6" },
  { value: 89, suffix: "%", label: "Completion Rate", icon: TrendingUp, color: "#8b5cf6" },
  { value: 30, suffix: "M+", label: "Learning Sessions", icon: BookOpen, color: "#06b6d4" },
  { value: 2, suffix: "M+", label: "Study Hours", icon: Clock, color: "#10b981" },
];

// Floating dashboard mockup data
const MOCKUP_STATS = [
  { label: "Learning Energy", value: "86%", color: "#3b82f6" },
  { label: "Daily Streak", value: "15🔥", color: "#f97316" },
  { label: "XP Today", value: "+240", color: "#8b5cf6" },
];

export default function HeroSection() {
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.3, triggerOnce: true });
  const mouseRef = useRef({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, -100]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
      mouseRef.current = { x, y };

      const light = document.getElementById("hero-light");
      if (light) {
        light.style.left = `${e.clientX}px`;
        light.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      style={{ y: heroY }}
    >
      {/* Mouse light effect */}
      <div
        id="hero-light"
        className="pointer-events-none fixed"
        style={{
          width: "600px",
          height: "600px",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />

      <motion.div
        className="relative z-10 section-container w-full"
        style={{ opacity: heroOpacity }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: Text Content */}
          <div className="flex flex-col items-start">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass"
              style={{ border: "1px solid rgba(59,130,246,0.2)" }}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}
              >
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium gradient-text">AI-Powered Learning Platform</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="font-display font-black leading-[1.05] mb-6"
              style={{ fontSize: "clamp(3rem,6vw,5.5rem)", letterSpacing: "-0.03em" }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <span className="text-white">Stay </span>
              <span className="gradient-text-hero">Motivated.</span>
              <br />
              <span className="text-white">Stay </span>
              <span className="gradient-text">Consistent.</span>
              <br />
              <span
                className="text-white/80"
                style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
              >
                Finish Every
              </span>
              <br />
              <span className="gradient-text-warm">Learning Journey.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-white/55 text-lg leading-relaxed mb-10 max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              SPURTI AI uses Artificial Intelligence to help students stay consistent, recover from setbacks,
              and achieve their goals through motivation, gamification, and personalized guidance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-14"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Link href="/login" className="btn-primary btn-ripple" data-cursor-hover>
                <Zap className="w-4 h-4" />
                Start Learning Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="btn-secondary group" data-cursor-hover>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                  <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5" />
                </div>
                Watch Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass-card p-4 text-center"
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <stat.icon className="w-5 h-5 mx-auto mb-2" style={{ color: stat.color }} />
                  <div className="font-display font-bold text-xl" style={{ color: stat.color }}>
                    {statsInView ? (
                      <CountUp
                        end={stat.value}
                        duration={2.5}
                        suffix={stat.suffix}
                        separator=","
                      />
                    ) : (
                      <span>0{stat.suffix}</span>
                    )}
                  </div>
                  <p className="text-white/40 text-xs mt-1 leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Floating Dashboard Mockup */}
          <motion.div
            className="relative h-[600px] hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Main dashboard card */}
            <motion.div
              className="absolute inset-8 glass-card overflow-hidden"
              style={{
                border: "1px solid rgba(59,130,246,0.15)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.1), 0 0 80px rgba(59,130,246,0.1)",
              }}
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Dashboard header */}
              <div className="p-5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/40 text-xs">Good Morning 👋</p>
                    <p className="font-display font-bold text-white text-lg">Rahul Sharma</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="px-3 py-1.5 rounded-full text-xs font-semibold"
                      style={{ background: "rgba(249,115,22,0.15)", color: "#f97316", border: "1px solid rgba(249,115,22,0.2)" }}
                    >
                      🔥 15 Day Streak
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard body */}
              <div className="p-5 space-y-4">
                {/* AI Message */}
                <div
                  className="rounded-xl p-4"
                  style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.1)" }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))" }}
                    >
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 mb-1">SPURTI AI</p>
                      <p className="text-sm text-white/80">You&apos;re only one task away from your daily goal! Let&apos;s finish the SQL module together. 🎯</p>
                    </div>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {MOCKUP_STATS.map((s) => (
                    <div key={s.label} className="glass rounded-xl p-3 text-center">
                      <p className="font-display font-bold text-lg" style={{ color: s.color }}>
                        {s.value}
                      </p>
                      <p className="text-white/35 text-xs">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Progress bars */}
                <div className="space-y-3">
                  {[
                    { label: "SQL Fundamentals", value: 78, color: "#3b82f6" },
                    { label: "React Basics", value: 55, color: "#8b5cf6" },
                    { label: "Data Structures", value: 42, color: "#06b6d4" },
                  ].map((course) => (
                    <div key={course.label}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-white/60">{course.label}</span>
                        <span style={{ color: course.color }}>{course.value}%</span>
                      </div>
                      <div className="xp-bar">
                        <motion.div
                          className="xp-bar-fill"
                          style={{ background: `linear-gradient(90deg, ${course.color}, ${course.color}aa)` }}
                          initial={{ width: 0 }}
                          animate={{ width: `${course.value}%` }}
                          transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Today's missions */}
                <div>
                  <p className="text-white/40 text-xs mb-2">Today&apos;s Missions</p>
                  <div className="space-y-2">
                    {[
                      { task: "Complete SQL Quiz", xp: "+50 XP", done: true },
                      { task: "Study 30 Minutes", xp: "+30 XP", done: true },
                      { task: "Write Reflection", xp: "+20 XP", done: false },
                    ].map((mission, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg"
                        style={{ background: mission.done ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.02)" }}
                      >
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            background: mission.done ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)",
                            border: `1px solid ${mission.done ? "rgba(16,185,129,0.4)" : "rgba(255,255,255,0.08)"}`,
                          }}
                        >
                          {mission.done && <Star className="w-2.5 h-2.5 text-emerald-400" />}
                        </div>
                        <span className={`text-sm flex-1 ${mission.done ? "text-white/40 line-through" : "text-white/70"}`}>
                          {mission.task}
                        </span>
                        <span className="text-xs text-purple-400">{mission.xp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating achievement card - top right */}
            <motion.div
              className="absolute -top-4 -right-4 glass-card px-4 py-3 flex items-center gap-3"
              style={{ border: "1px solid rgba(249,115,22,0.2)", minWidth: "180px" }}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-xs font-semibold text-orange-400">Achievement Unlocked!</p>
                <p className="text-xs text-white/50">Consistency Master</p>
              </div>
            </motion.div>

            {/* Floating XP card - bottom left */}
            <motion.div
              className="absolute -bottom-2 -left-4 glass-card px-4 py-3"
              style={{ border: "1px solid rgba(139,92,246,0.2)" }}
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(139,92,246,0.2)" }}
                >
                  <Target className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-white/40">Level Up!</p>
                  <p className="text-sm font-bold gradient-text">+240 XP earned</p>
                </div>
              </div>
            </motion.div>

            {/* AI Orb on mockup */}
            <motion.div
              className="absolute top-1/2 -right-8 w-14 h-14 rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, rgba(139,92,246,0.9), rgba(59,130,246,0.7) 40%, rgba(6,182,212,0.5) 70%)",
                boxShadow: "0 0 30px rgba(139,92,246,0.6), 0 0 60px rgba(59,130,246,0.3)",
              }}
              animate={{ scale: [1, 1.08, 1], y: [-3, 3, -3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <p className="text-white/25 text-xs tracking-widest uppercase">Scroll to explore</p>
        <div className="w-0.5 h-8 rounded-full bg-gradient-to-b from-blue-500/50 to-transparent" />
      </motion.div>
    </motion.section>
  );
}
