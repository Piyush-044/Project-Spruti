"use client";

import { motion } from "framer-motion";
import { Medal, Flame, Star, Award, TrendingUp } from "lucide-react";

const LEADERBOARD_USERS = [
  { rank: 1, name: "Ananya Roy", xp: 3450, streak: 22, avatar: "AR", isUser: false, badge: "Consistency Legend 👑" },
  { rank: 2, name: "Arjun Mehta", xp: 3200, streak: 15, avatar: "AM", isUser: false, badge: "Focus Hero 🎯" },
  { rank: 3, name: "Sneha Patel", xp: 2850, streak: 18, avatar: "SP", isUser: false, badge: "Quiz Champion ⚡" },
  { rank: 4, name: "Rahul Sharma (You)", xp: 2450, streak: 15, avatar: "RS", isUser: true, badge: "Consistency Master 🔥" },
  { rank: 5, name: "Priya Singh", xp: 2100, streak: 8, avatar: "PS", isUser: false, badge: "Fast Learner 🚀" },
];

export default function LeaderboardContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Leaderboard</h1>
        <p className="text-white/40">Healthy weekly progress tracking highlighting peer consistency</p>
      </div>

      <div className="glass-card p-6" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
        <p className="font-semibold text-white text-sm mb-4">Weekly Leaderboard Ranking</p>

        <div className="space-y-3">
          {LEADERBOARD_USERS.map((u, i) => (
            <motion.div
              key={u.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all"
              style={{
                background: u.isUser ? "rgba(59,130,246,0.1)" : "rgba(255,255,255,0.02)",
                border: u.isUser ? "1px solid rgba(59,130,246,0.2)" : "1px solid rgba(255,255,255,0.04)",
              }}
            >
              {/* Rank indicator */}
              <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm">
                {u.rank === 1 ? "🥇" : u.rank === 2 ? "🥈" : u.rank === 3 ? "🥉" : u.rank}
              </div>

              {/* Avatar */}
              <div className="w-9 h-9 rounded-xl bg-white/05 flex items-center justify-center font-bold text-xs">
                {u.avatar}
              </div>

              {/* User info */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${u.isUser ? "text-blue-400" : "text-white"}`}>
                  {u.name}
                </p>
                <p className="text-xs text-white/35 truncate">{u.badge}</p>
              </div>

              {/* Streak */}
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>{u.streak} days</span>
              </div>

              {/* XP */}
              <div className="text-right">
                <p className="text-sm font-bold text-white">{u.xp}</p>
                <p className="text-[10px] text-purple-400">Total XP</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
