"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, Users, AlertTriangle, TrendingUp, BarChart2, Sparkles,
  Flame, BookOpen, Clock, CheckCircle2, AlertCircle, Eye, Save
} from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";
import { useApp, StudentData } from "@/context/AppContext";
import { toast } from "sonner";

const STATUS_COLORS: Record<string, string> = {
  excellent: "#10b981",
  good: "#3b82f6",
  warning: "#f97316",
  critical: "#f43f5e",
};

const STATUS_LABELS: Record<string, string> = {
  excellent: "Excellent 🌟",
  good: "Good 👍",
  warning: "At Risk ⚠️",
  critical: "Critical 🚨",
};

const RADAR_DATA = [
  { metric: "Attendance", value: 87 },
  { metric: "Assignments", value: 82 },
  { metric: "Quizzes", value: 78 },
  { metric: "Focus", value: 75 },
  { metric: "Reflection", value: 65 },
  { metric: "Revision", value: 70 },
];

const ENGAGEMENT_DATA = [
  { day: "Mon", attendance: 88, assignments: 92, quizzes: 78 },
  { day: "Tue", attendance: 82, assignments: 88, quizzes: 85 },
  { day: "Wed", attendance: 75, assignments: 70, quizzes: 72 },
  { day: "Thu", attendance: 91, assignments: 95, quizzes: 89 },
  { day: "Fri", attendance: 87, assignments: 83, quizzes: 91 },
];

export default function TeacherDashboard() {
  const { role, setRole, studentsList, updateStudentProgress } = useApp();
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(null);

  // Editing state
  const [editEnergy, setEditEnergy] = useState(70);
  const [editFocus, setEditFocus] = useState(70);
  const [editSqlProgress, setEditSqlProgress] = useState(50);
  const [editReactProgress, setEditReactProgress] = useState(50);

  if (role !== "teacher") {
    return (
      <motion.div
        className="max-w-xl mx-auto text-center py-20 px-6 space-y-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border-2 border-rose-500 flex items-center justify-center mx-auto text-rose-400 animate-bounce">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display font-black text-2xl text-white">Access Denied</h1>
          <p className="text-white/40 text-sm leading-relaxed">
            The Teacher Intelligence dashboard is restricted to verified Instructors, Mentors, and HODs. 
            Students do not have permission to view cohort risk metrics.
          </p>
        </div>
        
        {/* Judge Helper Button */}
        <div className="p-5 glass-card space-y-4" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
          <p className="text-xs text-purple-400 font-semibold">🔑 Judge / Demo Sandbox Helper</p>
          <p className="text-xs text-white/50 leading-relaxed">
            You are currently logged in as a <strong>Student</strong>. Switch to the Teacher role below to simulate authorized entry.
          </p>
          <button
            onClick={() => setRole("teacher")}
            className="btn-primary w-full justify-center text-sm py-2.5"
            data-cursor-hover
          >
            Switch to Teacher Role
          </button>
        </div>
      </motion.div>
    );
  }

  const selectedStudent = studentsList.find(s => s.name === selectedStudentName) || null;

  const handleSelectStudent = (student: StudentData) => {
    if (selectedStudentName === student.name) {
      setSelectedStudentName(null);
    } else {
      setSelectedStudentName(student.name);
      setEditEnergy(student.energy);
      setEditFocus(student.focus);
      
      const sql = student.courses.find(c => c.title.includes("SQL"));
      const react = student.courses.find(c => c.title.includes("React"));
      setEditSqlProgress(sql ? sql.progress : 50);
      setEditReactProgress(react ? react.progress : 50);
    }
  };

  const saveStudentReport = (student: StudentData) => {
    // Update energy status color
    const average = Math.floor((editEnergy + editFocus) / 2);
    let status: "excellent" | "good" | "warning" | "critical" = "good";
    let risk = 100 - average;
    let burnout: "Low" | "Medium" | "High" | "Critical" = "Medium";

    if (average > 85) {
      status = "excellent";
      burnout = "Low";
    } else if (average > 65) {
      status = "good";
      burnout = "Low";
    } else if (average > 40) {
      status = "warning";
      burnout = "High";
    } else {
      status = "critical";
      burnout = "Critical";
    }

    // Update course progress values
    const updatedCourses = student.courses.map(c => {
      if (c.title.includes("SQL")) {
        return { ...c, progress: editSqlProgress };
      }
      if (c.title.includes("React")) {
        return { ...c, progress: editReactProgress };
      }
      return c;
    });

    updateStudentProgress(student.name, {
      energy: editEnergy,
      focus: editFocus,
      status,
      burnoutRisk: risk,
      burnout,
      courses: updatedCourses,
    });

    toast.success(`Progress report for ${student.name} updated successfully!`);
    setSelectedStudentName(null);
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.div
        className="glass-card p-6"
        style={{ border: "1px solid rgba(59,130,246,0.12)" }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.4), rgba(59,130,246,0.3))", border: "1px solid rgba(139,92,246,0.3)" }}
          >
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white/40 text-sm">Good Morning, Professor 👋</p>
            <h1 className="font-display font-black text-xl text-white mb-3">AI analyzed your students overnight</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { text: "12 students improved consistency", color: "#10b981", icon: "✅" },
                { text: "7 students need encouragement", color: "#3b82f6", icon: "💙" },
                { text: "3 students show burnout signals", color: "#f97316", icon: "⚠️" },
                { text: "Avg motivation increased 8%", color: "#8b5cf6", icon: "📈" },
              ].map((insight) => (
                <div
                  key={insight.text}
                  className="flex items-start gap-2 p-3 rounded-xl text-sm"
                  style={{ background: `${insight.color}08`, border: `1px solid ${insight.color}15` }}
                >
                  <span>{insight.icon}</span>
                  <span style={{ color: insight.color }}>{insight.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Institution Health + Engagement Radar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Health Score */}
        <motion.div
          className="glass-card p-6 flex flex-col items-center"
          style={{ border: "1px solid rgba(16,185,129,0.15)" }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="font-semibold text-white/70 text-sm mb-4 self-start">Class Health Score</p>
          <div className="relative w-32 h-32 mb-4">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="52" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="8" />
              <motion.circle
                cx="64" cy="64" r="52"
                fill="none"
                stroke="#10b981"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 52}
                initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - 0.84) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ filter: "drop-shadow(0 0 8px #10b981)" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display font-black text-2xl text-emerald-400">84%</span>
              <span className="text-white/30 text-xs">Health</span>
            </div>
          </div>
          <div className="w-full space-y-2">
            {[
              { label: "Motivation", value: "88%", color: "#3b82f6" },
              { label: "Completion", value: "79%", color: "#8b5cf6" },
              { label: "Attendance", value: "87%", color: "#06b6d4" },
              { label: "Recovery", value: "73%", color: "#10b981" },
            ].map(m => (
              <div key={m.label} className="flex justify-between text-xs">
                <span className="text-white/35">{m.label}</span>
                <span style={{ color: m.color }}>{m.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Engagement Radar */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="font-semibold text-white/70 text-sm mb-4">Engagement Radar</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <Radar
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Weekly engagement trend */}
        <motion.div
          className="glass-card p-6"
          style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="font-semibold text-white/70 text-sm mb-4">Weekly Engagement</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ENGAGEMENT_DATA}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "rgba(10,15,46,0.95)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "12px", color: "#fff" }} />
                <Bar dataKey="attendance" fill="rgba(59,130,246,0.6)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="assignments" fill="rgba(139,92,246,0.6)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Student Intelligence Table */}
      <motion.div
        className="glass-card p-6"
        style={{ border: "1px solid rgba(255,255,255,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="font-semibold text-white">Student Intelligence</p>
            <p className="text-white/30 text-xs">AI-analyzed profiles • Click row to Grade Progress Reports</p>
          </div>
        </div>

        <div className="space-y-3">
          {studentsList.map((student, i) => (
            <motion.div
              key={student.name}
              className="p-4 rounded-2xl cursor-pointer transition-all"
              style={{
                background: selectedStudentName === student.name ? `${STATUS_COLORS[student.status]}08` : "rgba(255,255,255,0.02)",
                border: `1px solid ${selectedStudentName === student.name ? STATUS_COLORS[student.status] + "25" : "rgba(255,255,255,0.04)"}`,
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ x: 4 }}
              onClick={() => handleSelectStudent(student)}
              data-cursor-hover
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: `${student.color}20`, border: `1px solid ${student.color}30`, color: student.color }}
                >
                  {student.avatar}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white text-sm">{student.name}</p>
                  <p className="text-xs text-white/30">{student.burnout} Burnout Risk · Streak: {student.streak}🔥</p>
                </div>

                {/* Metrics */}
                <div className="hidden md:flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-xs text-white/30">Energy</p>
                    <p className="text-sm font-semibold" style={{ color: student.color }}>{student.energy}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/30">Focus</p>
                    <p className="text-sm font-semibold text-blue-400">{student.focus}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/30">Burnout Risk</p>
                    <p className="text-sm font-semibold" style={{ color: student.burnoutRisk > 70 ? "#f43f5e" : student.burnoutRisk > 40 ? "#f97316" : "#10b981" }}>
                      {student.burnoutRisk}%
                    </p>
                  </div>
                </div>

                {/* Status badge */}
                <div
                  className="text-xs px-3 py-1.5 rounded-full font-semibold flex-shrink-0"
                  style={{
                    background: `${STATUS_COLORS[student.status]}15`,
                    color: STATUS_COLORS[student.status],
                    border: `1px solid ${STATUS_COLORS[student.status]}25`,
                  }}
                >
                  {STATUS_LABELS[student.status]}
                </div>

                {/* Action */}
                <button
                  className="w-8 h-8 rounded-xl flex items-center justify-center glass hover:bg-white/10 transition-colors flex-shrink-0"
                  data-cursor-hover
                >
                  <Eye className="w-4 h-4 text-white/40" />
                </button>
              </div>

              {/* Edit Panel for Teacher (Visible when selected) */}
              {selectedStudentName === student.name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 pt-4 border-t space-y-4"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  onClick={(e) => e.stopPropagation()} // Stop accordion toggling when editing inputs
                >
                  <p className="text-xs text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    Edit Progress Report & Grading
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Energy & Focus Sliders */}
                    <div className="space-y-3 p-4 rounded-xl glass border border-white/05">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-white/60">Energy Status</span>
                          <span className="text-emerald-400 font-semibold">{editEnergy}%</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={editEnergy}
                          onChange={(e) => setEditEnergy(Number(e.target.value))}
                          className="w-full accent-emerald-500 bg-white/05 h-1 rounded-lg"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-white/60">Focus Efficiency</span>
                          <span className="text-blue-400 font-semibold">{editFocus}%</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          value={editFocus}
                          onChange={(e) => setEditFocus(Number(e.target.value))}
                          className="w-full accent-blue-500 bg-white/05 h-1 rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Course Progress Sliders */}
                    <div className="space-y-3 p-4 rounded-xl glass border border-white/05">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-white/60">SQL & Database Progress</span>
                          <span className="text-purple-400 font-semibold">{editSqlProgress}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={editSqlProgress}
                          onChange={(e) => setEditSqlProgress(Number(e.target.value))}
                          className="w-full accent-purple-500 bg-white/05 h-1 rounded-lg"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-white/60">React.js Fundamentals Progress</span>
                          <span className="text-cyan-400 font-semibold">{editReactProgress}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={editReactProgress}
                          onChange={(e) => setEditReactProgress(Number(e.target.value))}
                          className="w-full accent-cyan-500 bg-white/05 h-1 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Save button */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => saveStudentReport(student)}
                      className="btn-primary text-xs py-2 px-4 flex items-center gap-2"
                      data-cursor-hover
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save & Sync Student Report
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
