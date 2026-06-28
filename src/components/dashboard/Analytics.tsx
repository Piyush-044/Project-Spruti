"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { TrendingUp, Clock, Target, Brain, Calendar, Zap } from "lucide-react";

const WEEKLY_HOURS = [
  { day: "Mon", hours: 2.5, xp: 120, quizzes: 78 },
  { day: "Tue", hours: 3.2, xp: 180, quizzes: 85 },
  { day: "Wed", hours: 1.8, xp: 90, quizzes: 72 },
  { day: "Thu", hours: 4.1, xp: 240, quizzes: 91 },
  { day: "Fri", hours: 3.5, xp: 200, quizzes: 88 },
  { day: "Sat", hours: 2.0, xp: 110, quizzes: 76 },
  { day: "Sun", hours: 1.5, xp: 80, quizzes: 70 },
];

const MOOD_TREND = [
  { day: "Mon", mood: 4 }, { day: "Tue", mood: 5 }, { day: "Wed", mood: 3 },
  { day: "Thu", mood: 5 }, { day: "Fri", mood: 4 }, { day: "Sat", mood: 3 }, { day: "Sun", mood: 4 },
];

const HEATMAP_DATA = Array.from({ length: 7 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => ({
    week, day,
    value: Math.random() > 0.3 ? Math.floor(Math.random() * 4) + 1 : 0,
  }))
).flat();

const TOPIC_PERFORMANCE = [
  { topic: "SQL Basics", accuracy: 92, color: "#3b82f6" },
  { topic: "Normalization", accuracy: 68, color: "#f97316" },
  { topic: "Joins", accuracy: 75, color: "#8b5cf6" },
  { topic: "React Hooks", accuracy: 88, color: "#06b6d4" },
  { topic: "DSA Trees", accuracy: 55, color: "#f43f5e" },
  { topic: "Algorithms", accuracy: 71, color: "#10b981" },
];

const STATS_CARDS = [
  { label: "Study Hours (Week)", value: "18.6h", change: "+22%", icon: Clock, color: "#3b82f6" },
  { label: "XP Earned (Week)", value: "1,020", change: "+15%", icon: Zap, color: "#8b5cf6" },
  { label: "Quiz Accuracy", value: "82.8%", change: "+8%", icon: Target, color: "#10b981" },
  { label: "Focus Score", value: "87%", change: "+5%", icon: Brain, color: "#06b6d4" },
];

const tooltipStyle = {
  contentStyle: {
    background: "rgba(10,15,46,0.95)",
    border: "1px solid rgba(59,130,246,0.2)",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "12px",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Analytics</h1>
        <p className="text-white/40">Your complete learning performance breakdown</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            className="glass-card p-5"
            style={{ border: `1px solid ${card.color}15` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${card.color}15` }}>
                <card.icon className="w-4.5 h-4.5" style={{ color: card.color }} />
              </div>
              <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>
                {card.change}
              </span>
            </div>
            <p className="font-display font-black text-2xl text-white">{card.value}</p>
            <p className="text-white/35 text-xs mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Hours */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="font-semibold text-white text-sm mb-5">Weekly Learning Hours</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_HOURS}>
                <defs>
                  <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="hours" stroke="#3b82f6" strokeWidth={2} fill="url(#hoursGrad)" dot={{ fill: "#3b82f6", r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* XP Growth */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="font-semibold text-white text-sm mb-5">XP Growth & Quiz Accuracy</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WEEKLY_HOURS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                <Tooltip {...tooltipStyle} />
                <Line type="monotone" dataKey="xp" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: "#8b5cf6", r: 3 }} />
                <Line type="monotone" dataKey="quizzes" stroke="#06b6d4" strokeWidth={2} dot={{ fill: "#06b6d4", r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic performance */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="font-semibold text-white text-sm mb-5">Topic-wise Quiz Accuracy</p>
          <div className="space-y-3">
            {TOPIC_PERFORMANCE.map((topic, i) => (
              <div key={topic.topic}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-white/60">{topic.topic}</span>
                  <span style={{ color: topic.accuracy > 80 ? "#10b981" : topic.accuracy > 65 ? "#f97316" : "#f43f5e" }}>
                    {topic.accuracy}%
                  </span>
                </div>
                <div className="xp-bar">
                  <motion.div
                    className="xp-bar-fill"
                    style={{ background: topic.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${topic.accuracy}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity heatmap */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="font-semibold text-white text-sm mb-5">Learning Activity Heatmap</p>
          <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <p key={i} className="text-xs text-white/25 text-center mb-1">{d}</p>
            ))}
            {HEATMAP_DATA.map((cell, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-sm"
                style={{
                  background: cell.value === 0 ? "rgba(255,255,255,0.03)"
                    : cell.value === 1 ? "rgba(59,130,246,0.2)"
                    : cell.value === 2 ? "rgba(59,130,246,0.4)"
                    : cell.value === 3 ? "rgba(59,130,246,0.6)"
                    : "#3b82f6",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.005 }}
                title={`${cell.value * 30}min`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2 mt-4 text-xs text-white/30">
            <span>Less</span>
            {["rgba(59,130,246,0.1)", "rgba(59,130,246,0.3)", "rgba(59,130,246,0.6)", "#3b82f6"].map((c, i) => (
              <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c }} />
            ))}
            <span>More</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
