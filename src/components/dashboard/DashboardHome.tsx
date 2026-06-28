"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import {
  Sparkles, Flame, Zap, Target, Brain, Calendar, Star, Award,
  TrendingUp, Clock, BookOpen, Heart, CheckCircle2, Circle,
  ChevronRight, Plus, Play, BarChart2, Coffee, Smile, Meh,
  Frown, AlertCircle
} from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar
} from "recharts";

// ─── Data ────────────────────────────────────────────────────────────────────
const GREETING_MESSAGES = [
  "You're only one task away from maintaining your 15-day streak! 🔥",
  "You've improved 18% this week. Keep the momentum going! 📈",
  "Today is a perfect day to finish your SQL module. You're 78% done! 🎯",
  "Your AI Twin is ready to evolve — complete today's missions! ✨",
];

const MISSIONS = [
  { id: 1, title: "Complete SQL Quiz", xp: 50, progress: 100, icon: "⚡", color: "#3b82f6", done: true },
  { id: 2, title: "Study 30 Minutes", xp: 30, progress: 100, icon: "📚", color: "#8b5cf6", done: true },
  { id: 3, title: "Write Reflection", xp: 20, progress: 0, icon: "📝", color: "#06b6d4", done: false },
  { id: 4, title: "Help One Peer", xp: 40, progress: 0, icon: "🤝", color: "#10b981", done: false },
];

const WEEKLY_DATA = [
  { day: "Mon", hours: 2.5, xp: 120 },
  { day: "Tue", hours: 3.2, xp: 180 },
  { day: "Wed", hours: 1.8, xp: 90 },
  { day: "Thu", hours: 4.1, xp: 240 },
  { day: "Fri", hours: 3.5, xp: 200 },
  { day: "Sat", hours: 2.0, xp: 110 },
  { day: "Sun", hours: 1.5, xp: 80 },
];

const MOODS = [
  { icon: Smile, label: "Happy", color: "#10b981", bg: "#10b98115" },
  { icon: Target, label: "Focused", color: "#3b82f6", bg: "#3b82f615" },
  { icon: Meh, label: "Neutral", color: "#8b5cf6", bg: "#8b5cf615" },
  { icon: Coffee, label: "Tired", color: "#f97316", bg: "#f9731615" },
  { icon: Frown, label: "Stressed", color: "#f43f5e", bg: "#f43f5e15" },
];

const ACHIEVEMENTS_RECENT = [
  { title: "Consistency Master", desc: "30 Day Streak", icon: "🏆", color: "#f59e0b" },
  { title: "Quiz Champion", desc: "10 Perfect Scores", icon: "⚡", color: "#3b82f6" },
  { title: "Fast Learner", desc: "Complete 3 modules in 1 day", icon: "🚀", color: "#8b5cf6" },
];

// ─── Sub Components ───────────────────────────────────────────────────────────
function GreetingHero() {
  const [msgIndex, setMsgIndex] = useState(0);
  const { currentUser } = useApp();

  const userName = currentUser ? currentUser.name : "Rahul Sharma";
  const userLevel = currentUser ? currentUser.level : 7;
  const userStreak = currentUser ? currentUser.streak : 15;
  const userXP = currentUser ? currentUser.xp : 2450;

  useEffect(() => {
    const t = setInterval(() => setMsgIndex(i => (i + 1) % GREETING_MESSAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <motion.div
      className="glass-card p-6 mb-6 relative overflow-hidden"
      style={{ border: "1px solid rgba(59,130,246,0.12)" }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Background aurora */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(59,130,246,0.06), transparent 60%)" }}
      />

      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-white/40 text-sm mb-1">{greeting} 👋</p>
          <h1 className="font-display font-black text-2xl text-white mb-3" style={{ letterSpacing: "-0.02em" }}>
            {userName}
          </h1>
          <AnimatePresence mode="wait">
            <motion.div
              key={msgIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="flex items-start gap-2 max-w-lg"
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: "rgba(139,92,246,0.2)" }}
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
              </div>
              <p className="text-white/65 text-sm leading-relaxed">{GREETING_MESSAGES[msgIndex]}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quick stats row */}
        <div className="flex items-center gap-4 flex-wrap">
          {[
            { icon: Flame, value: userStreak.toString(), label: "Day Streak", color: "#f97316" },
            { icon: Zap, value: userXP.toLocaleString(), label: "Total XP", color: "#8b5cf6" },
            { icon: Star, value: `Lv.${userLevel}`, label: "Current Level", color: "#f59e0b" },
          ].map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="text-center">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-1"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <p className="font-bold text-white text-sm">{value}</p>
              <p className="text-white/30 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function LearningEnergyWidget() {
  const { ref, inView } = useInView({ triggerOnce: true });
  const { currentUser } = useApp();

  const energy = currentUser ? currentUser.energy : 86;
  const focus = currentUser ? currentUser.focus : 78;
  const streak = currentUser ? currentUser.streak : 15;

  const rings = [
    { label: "Consistency", value: Math.min(100, streak * 6.5), color: "#3b82f6" },
    { label: "Focus", value: focus, color: "#8b5cf6" },
    { label: "Energy", value: energy, color: "#06b6d4" },
    { label: "Momentum", value: Math.floor((energy + focus) / 2), color: "#10b981" },
  ];

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 flex flex-col items-center"
      style={{ border: "1px solid rgba(59,130,246,0.12)" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
    >
      <p className="font-semibold text-white/70 text-sm mb-4 self-start">Learning Energy</p>

      {/* Energy reactor */}
      <div className="relative w-40 h-40 mb-6">
        {/* Outer rings */}
        {rings.map((ring, i) => {
          const r = 54 + (i + 1) * 8;
          const circ = 2 * Math.PI * r;
          return (
            <svg
              key={ring.label}
              className="absolute inset-0 w-full h-full -rotate-90"
              viewBox="0 0 160 160"
              style={{ transform: `rotate(-90deg) scale(${1 + i * 0.07})`, transformOrigin: "center" }}
            >
              <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
              <motion.circle
                cx="80" cy="80" r={r}
                fill="none"
                stroke={ring.color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={inView ? circ * (1 - ring.value / 100) : circ}
                initial={{ strokeDashoffset: circ }}
                animate={inView ? { strokeDashoffset: circ * (1 - ring.value / 100) } : {}}
                transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                style={{ filter: `drop-shadow(0 0 4px ${ring.color})` }}
              />
            </svg>
          );
        })}

        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="font-display font-black gradient-text"
            style={{ fontSize: "2rem" }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {inView ? <CountUp end={energy} duration={2} suffix="%" /> : "0%"}
          </motion.div>
          <p className="text-white/40 text-xs">Energy</p>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 w-full">
        {rings.map(ring => (
          <div key={ring.label} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: ring.color }} />
            <span className="text-xs text-white/40">{ring.label}</span>
            <span className="text-xs font-semibold ml-auto" style={{ color: ring.color }}>{ring.value}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

import DailyMissions from "@/components/dashboard/DailyMissions";

function AIMotivationCard() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [tip, setTip] = useState("Based on your study pattern, the best time to tackle SQL Normalization is between 9-11am. You have a 92% focus score during morning sessions. Let's lock in that time today! 🎯");

  const tips = [
    "You've already completed 80% of this week's target. Just 2 more sessions to hit 100%! The finish line is closer than you think. 💪",
    "Your quiz accuracy improved from 68% to 84% in just 3 weeks. You're learning faster than 89% of students in your cohort! 🚀",
    "Completing one quiz today keeps your streak alive and earns you 50 XP. Your AI Twin is ready to evolve to Confident Stage! ✨",
  ];

  const generate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setTip(tips[Math.floor(Math.random() * tips.length)]);
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(139,92,246,0.15)", gridColumn: "span 2" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-start gap-4">
        <motion.div
          className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.4), rgba(59,130,246,0.3))",
            border: "1px solid rgba(139,92,246,0.3)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Brain className="w-6 h-6 text-white" />
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="font-semibold text-white text-sm">AI Daily Insight</p>
              <p className="text-white/30 text-xs">Personalized for your learning profile</p>
            </div>
            <motion.button
              onClick={generate}
              className="text-xs px-3 py-1.5 rounded-xl font-medium"
              style={{
                background: "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.2)",
                color: "#a78bfa",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-cursor-hover
            >
              {isGenerating ? "Thinking..." : "✨ Generate New"}
            </motion.button>
          </div>

          {isGenerating ? (
            <div className="space-y-2">
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-4/5 rounded" />
              <div className="skeleton h-4 w-3/5 rounded" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.p
                key={tip}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-white/65 text-sm leading-relaxed"
              >
                {tip}
              </motion.p>
            </AnimatePresence>
          )}

          <div className="flex items-center gap-4 mt-4">
            <button className="btn-primary text-sm py-2 px-4 flex items-center gap-2" data-cursor-hover>
              <Play className="w-3.5 h-3.5" />
              Start Focus Session
            </button>
            <button className="text-sm text-white/40 hover:text-white transition-colors" data-cursor-hover>
              View Study Plan →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function WeeklyChart() {
  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="font-semibold text-white text-sm">Weekly Learning Hours</p>
          <p className="text-white/30 text-xs">This week vs last week</p>
        </div>
        <div
          className="text-xs px-2.5 py-1 rounded-full"
          style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}
        >
          ↑ 18% this week
        </div>
      </div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={WEEKLY_DATA}>
            <defs>
              <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(10,15,46,0.95)",
                border: "1px solid rgba(59,130,246,0.2)",
                borderRadius: "12px",
                color: "#fff",
              }}
            />
            <Area
              type="monotone"
              dataKey="hours"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#hoursGrad)"
              dot={{ fill: "#3b82f6", strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, fill: "#60a5fa" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState(1);

  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <p className="font-semibold text-white text-sm mb-1">How are you feeling?</p>
      <p className="text-white/30 text-xs mb-4">Your mood helps SPURTI AI personalize your experience</p>

      <div className="flex justify-between">
        {MOODS.map((mood, i) => (
          <motion.button
            key={mood.label}
            onClick={() => setSelectedMood(i)}
            className="flex flex-col items-center gap-2 p-2 rounded-xl transition-all"
            style={{
              background: selectedMood === i ? mood.bg : "transparent",
              border: selectedMood === i ? `1px solid ${mood.color}30` : "1px solid transparent",
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            data-cursor-hover
          >
            <mood.icon
              className="w-6 h-6"
              style={{ color: selectedMood === i ? mood.color : "rgba(255,255,255,0.25)" }}
            />
            <span
              className="text-xs font-medium"
              style={{ color: selectedMood === i ? mood.color : "rgba(255,255,255,0.25)" }}
            >
              {mood.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function RecentAchievements() {
  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="font-semibold text-white text-sm">Recent Achievements</p>
        <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors" data-cursor-hover>
          View All →
        </button>
      </div>
      <div className="space-y-3">
        {ACHIEVEMENTS_RECENT.map((ach, i) => (
          <motion.div
            key={ach.title}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: `${ach.color}15`, border: `1px solid ${ach.color}20` }}
            >
              {ach.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white/80 truncate">{ach.title}</p>
              <p className="text-xs text-white/35 truncate">{ach.desc}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-white/20 flex-shrink-0" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function XPProgress() {
  const { currentUser } = useApp();

  const userLevel = currentUser ? currentUser.level : 7;
  const userXP = currentUser ? currentUser.xp : 2450;

  const nextLevelThreshold = userLevel * 500;
  const prevLevelThreshold = (userLevel - 1) * 500;
  const levelProgress = ((userXP - prevLevelThreshold) / 500) * 100;
  const xpNeeded = nextLevelThreshold - userXP;

  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(139,92,246,0.12)" }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.25 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-semibold text-white text-sm">Level Progress</p>
          <p className="text-white/30 text-xs">Level {userLevel} → Level {userLevel + 1}</p>
        </div>
        <div
          className="px-3 py-1 rounded-full font-bold text-sm"
          style={{
            background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))",
            border: "1px solid rgba(139,92,246,0.3)",
            color: "#a78bfa",
          }}
        >
          Lv.{userLevel}
        </div>
      </div>

      {/* XP bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-white/40">{userXP} XP</span>
          <span className="text-purple-400">{nextLevelThreshold} XP</span>
        </div>
        <div className="xp-bar h-3 rounded-full">
          <motion.div
            className="xp-bar-fill rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(0, Math.min(100, levelProgress))}%` }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          />
        </div>
        <p className="text-xs text-white/30 mt-1.5">{Math.max(0, xpNeeded)} XP until Level {userLevel + 1}</p>
      </div>

      {/* XP breakdown */}
      <div className="space-y-2">
        {[
          { source: "Study Sessions", xp: Math.floor(userXP * 0.49), color: "#3b82f6" },
          { source: "Quiz Performance", xp: Math.floor(userXP * 0.32), color: "#8b5cf6" },
          { source: "Missions", xp: Math.floor(userXP * 0.19), color: "#06b6d4" },
        ].map(item => (
          <div key={item.source} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
              <span className="text-white/40">{item.source}</span>
            </div>
            <span style={{ color: item.color }}>+{item.xp} XP</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main Dashboard Home ──────────────────────────────────────────────────────
export default function DashboardHome() {
  const { currentUser } = useApp();
  return (
    <div className="space-y-6">
      <GreetingHero />

      {/* Top row: Energy + XP + AI Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <LearningEnergyWidget />
        <XPProgress />
        <div className="md:col-span-2 lg:col-span-2">
          <AIMotivationCard />
        </div>
      </div>

      {/* Middle row: Missions + Chart + Mood */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DailyMissions />
        <WeeklyChart />
        <div className="space-y-6">
          <MoodTracker />
          <RecentAchievements />
        </div>
      </div>

      {/* Learning courses */}
      <motion.div
        className="glass-card p-6"
        style={{ border: "1px solid rgba(255,255,255,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-between mb-5">
          <p className="font-semibold text-white">Active Courses</p>
          <button className="btn-secondary text-sm py-2 px-4 flex items-center gap-2" data-cursor-hover>
            <Plus className="w-4 h-4" />
            Add Course
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(currentUser ? currentUser.courses : [
            { title: "SQL & Database Design", progress: 78, icon: "🗄️", color: "#3b82f6", next: "Normalization" },
            { title: "React.js Fundamentals", progress: 55, icon: "⚛️", color: "#8b5cf6", next: "Hooks & Context" },
            { title: "Data Structures & Algorithms", progress: 42, icon: "📊", color: "#06b6d4", next: "Binary Trees" },
          ]).map((course: any) => (
            <motion.div
              key={course.title}
              className="p-4 rounded-2xl cursor-pointer"
              style={{
                background: `${course.color}06`,
                border: `1px solid ${course.color}15`,
              }}
              whileHover={{ y: -4, scale: 1.01 }}
              data-cursor-hover
            >
              <div className="text-2xl mb-3">{course.icon}</div>
              <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2">{course.title}</h3>
              <p className="text-xs text-white/35 mb-3">Next: {course.next}</p>
              <div className="flex items-center gap-2">
                <div className="xp-bar flex-1">
                  <motion.div
                    className="xp-bar-fill"
                    style={{ background: course.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </div>
                <span className="text-xs font-semibold" style={{ color: course.color }}>{course.progress}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
