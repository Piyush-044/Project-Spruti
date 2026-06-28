"use client";

import { motion } from "framer-motion";
import { User, Sparkles, BookOpen, Star, Award, Shield } from "lucide-react";

export default function ProfileContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Student Profile</h1>
        <p className="text-white/40">Manage your learning identity, twin evolution, and certificates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card / AI Twin Evolution */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-6 text-center" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            {/* Holographic Orb/Avatar */}
            <div className="relative w-28 h-28 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 opacity-20 blur-md animate-pulse" />
              <div
                className="w-24 h-24 rounded-full mx-auto flex items-center justify-center font-bold text-2xl"
                style={{
                  background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
                  boxShadow: "0 0 30px rgba(139,92,246,0.6)",
                }}
              >
                RS
              </div>
            </div>

            <h3 className="font-display font-black text-lg text-white">Rahul Sharma</h3>
            <p className="text-xs text-white/40 mb-3">Computer Science Learner</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-purple-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Level 7 Student
            </div>
          </div>

          {/* AI Learning Twin Stats */}
          <div className="glass-card p-5" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
            <p className="font-semibold text-white text-xs mb-3 uppercase tracking-wider">AI Learning Twin</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/40">State</span>
                <span className="text-emerald-400 font-semibold">Thriving ✨</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/40">Energy Status</span>
                <span className="text-blue-400 font-semibold">92% Consistency</span>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Paths & Certifications */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-6" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white text-sm mb-4">Active Learning Path</p>
            <div className="space-y-4">
              {[
                { title: "Database Systems & Design", progress: 78, status: "Active" },
                { title: "Frontend Architecture & React", progress: 55, status: "Active" }
              ].map(path => (
                <div key={path.title} className="p-4 rounded-xl bg-white/02 border border-white/04">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-white/80">{path.title}</span>
                    <span className="text-blue-400">{path.progress}% Complete</span>
                  </div>
                  <div className="xp-bar">
                    <div className="xp-bar-fill" style={{ width: `${path.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white text-sm mb-4">Certifications Earned</p>
            <div className="space-y-3">
              {[
                { title: "SQL Fundamentals Certification", date: "Dec 12, 2024", id: "SPURTI-SQL-987" }
              ].map(c => (
                <div key={c.title} className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-500/03 border border-emerald-500/10">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white">{c.title}</p>
                    <p className="text-[10px] text-white/30">ID: {c.id} • Issued: {c.date}</p>
                  </div>
                  <button className="text-[10px] px-2.5 py-1.5 rounded-lg glass border-white/05 text-white/60 hover:text-white" data-cursor-hover>
                    Share
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
