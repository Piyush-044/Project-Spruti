"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Lock, Info } from "lucide-react";

const BADGES = [
  { id: 1, title: "Consistency Master", desc: "Maintained a 30-day learning streak without missing a single day.", icon: "🔥", rarity: "Legendary", color: "#f59e0b", unlocked: true, date: "Dec 15, 2024", xp: 500 },
  { id: 2, title: "Quiz Champion", desc: "Scored 100% on 10 consecutive quizzes. Absolute perfection.", icon: "⚡", rarity: "Epic", color: "#8b5cf6", unlocked: true, date: "Dec 10, 2024", xp: 300 },
  { id: 3, title: "Fast Learner", desc: "Completed 3 full course modules in a single day.", icon: "🚀", rarity: "Rare", color: "#3b82f6", unlocked: true, date: "Dec 5, 2024", xp: 200 },
  { id: 4, title: "Recovery Hero", desc: "Made a full comeback after 7+ days of inactivity. Resilience defined.", icon: "💪", rarity: "Epic", color: "#10b981", unlocked: true, date: "Nov 28, 2024", xp: 350 },
  { id: 5, title: "Peer Mentor", desc: "Helped 5 peers with study questions in the community.", icon: "🤝", rarity: "Rare", color: "#06b6d4", unlocked: true, date: "Nov 20, 2024", xp: 250 },
  { id: 6, title: "Night Owl", desc: "Completed a full study session after 11pm for 5 days.", icon: "🦉", rarity: "Common", color: "#a78bfa", unlocked: true, date: "Nov 15, 2024", xp: 100 },
  { id: 7, title: "Focus Expert", desc: "Maintained 90+ focus score for an entire week.", icon: "🎯", rarity: "Rare", color: "#f97316", unlocked: false, date: null, xp: 200 },
  { id: 8, title: "Completion Legend", desc: "Completed 5 full courses from start to finish.", icon: "🏆", rarity: "Legendary", color: "#fbbf24", unlocked: false, date: null, xp: 1000 },
  { id: 9, title: "Community Star", desc: "Received 50 thanks from the learning community.", icon: "⭐", rarity: "Epic", color: "#ec4899", unlocked: false, date: null, xp: 400 },
];

const RARITY_COLORS: Record<string, string> = {
  Common: "#6b7280",
  Rare: "#3b82f6",
  Epic: "#8b5cf6",
  Legendary: "#f59e0b",
};

function BadgeCard({ badge }: { badge: typeof BADGES[0] }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <motion.div
      className="relative glass-card p-5 flex flex-col items-center text-center cursor-pointer"
      style={{
        border: badge.unlocked ? `1px solid ${badge.color}20` : "1px solid rgba(255,255,255,0.04)",
        opacity: badge.unlocked ? 1 : 0.5,
      }}
      whileHover={{ scale: 1.04, y: -4 }}
      onHoverStart={() => setShowInfo(true)}
      onHoverEnd={() => setShowInfo(false)}
      data-cursor-hover
    >
      {/* Rarity glow */}
      {badge.unlocked && (
        <div
          className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: `radial-gradient(circle at center, ${badge.color}08, transparent 70%)` }}
        />
      )}

      {/* Badge icon */}
      <motion.div
        className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3"
        style={{
          background: badge.unlocked ? `${badge.color}15` : "rgba(255,255,255,0.04)",
          border: `2px solid ${badge.unlocked ? badge.color + "30" : "rgba(255,255,255,0.06)"}`,
          boxShadow: badge.unlocked ? `0 0 20px ${badge.color}20` : "none",
        }}
        animate={badge.unlocked ? { rotateY: [0, 5, -5, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {badge.unlocked ? badge.icon : <Lock className="w-6 h-6 text-white/20" />}

        {/* Shine effect */}
        {badge.unlocked && (
          <motion.div
            className="absolute top-1 left-1 w-4 h-4 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent)" }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      {/* Rarity badge */}
      <div
        className="text-xs px-2 py-0.5 rounded-full mb-2 font-semibold"
        style={{
          background: `${RARITY_COLORS[badge.rarity]}15`,
          color: RARITY_COLORS[badge.rarity],
          border: `1px solid ${RARITY_COLORS[badge.rarity]}25`,
        }}
      >
        {badge.rarity}
      </div>

      <h3 className="font-semibold text-white text-sm mb-1">{badge.title}</h3>
      <p className="text-white/30 text-xs leading-relaxed line-clamp-2">{badge.desc}</p>

      {badge.unlocked && (
        <div className="mt-3 flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs text-amber-400 font-semibold">+{badge.xp} XP</span>
        </div>
      )}

      {/* Hover tooltip */}
      <AnimatePresence>
        {showInfo && badge.unlocked && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-10 glass-card px-3 py-2 w-48 text-center"
            style={{ border: `1px solid ${badge.color}20` }}
          >
            <p className="text-xs text-white/60">Earned: {badge.date}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AchievementsPage() {
  const unlocked = BADGES.filter(b => b.unlocked).length;
  const totalXP = BADGES.filter(b => b.unlocked).reduce((sum, b) => sum + b.xp, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-black text-2xl text-white mb-1">Achievement Gallery</h1>
          <p className="text-white/40">Your trophy room — {unlocked}/{BADGES.length} badges earned</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass-card px-4 py-2 text-center" style={{ border: "1px solid rgba(245,158,11,0.2)" }}>
            <p className="text-amber-400 font-bold">{totalXP} XP</p>
            <p className="text-white/30 text-xs">From badges</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="glass-card p-5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-white/70">Collection Progress</p>
          <p className="text-sm font-bold gradient-text">{unlocked}/{BADGES.length} Badges</p>
        </div>
        <div className="xp-bar h-3 rounded-full">
          <motion.div
            className="xp-bar-fill rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(unlocked / BADGES.length) * 100}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Badge grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {BADGES.map((badge, i) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
          >
            <BadgeCard badge={badge} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
