"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Play } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

export default function DailyMissions() {
  const { currentUser, completeMission } = useApp();

  const missions = currentUser ? currentUser.missions : [
    { id: 1, title: "Complete SQL Quiz", xp: 50, progress: 100, icon: "⚡", color: "#3b82f6", done: true },
    { id: 2, title: "Study 30 Minutes", xp: 30, progress: 100, icon: "📚", color: "#8b5cf6", done: true },
    { id: 3, title: "Write Reflection", xp: 20, progress: 0, icon: "📝", color: "#06b6d4", done: false },
    { id: 4, title: "Help One Peer", xp: 40, progress: 0, icon: "🤝", color: "#10b981", done: false },
  ];

  const handleComplete = (id: number, title: string, xp: number) => {
    completeMission(id);
    toast.success(`Completed: "${title}"! +${xp} XP gained.`);
  };

  return (
    <motion.div
      className="glass-card p-6"
      style={{ border: "1px solid rgba(255,255,255,0.06)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-semibold text-white text-sm">Daily Missions</p>
          <p className="text-white/30 text-xs">{missions.filter((m: any) => m.done).length}/{missions.length} completed</p>
        </div>
        <div
          className="text-xs px-2.5 py-1 rounded-full font-semibold"
          style={{ background: "rgba(249,115,22,0.1)", color: "#f97316", border: "1px solid rgba(249,115,22,0.2)" }}
        >
          +140 XP today
        </div>
      </div>

      <div className="space-y-3">
        {missions.map((mission: any, i: number) => (
          <motion.div
            key={mission.id}
            className="flex items-center gap-3 p-3 rounded-xl group cursor-pointer transition-all"
            style={{
              background: mission.done ? `${mission.color}06` : "rgba(255,255,255,0.02)",
              border: `1px solid ${mission.done ? mission.color + "20" : "rgba(255,255,255,0.04)"}`,
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.01 }}
            onClick={() => !mission.done && handleComplete(mission.id, mission.title, mission.xp)}
          >
            <span className="text-xl">{mission.icon}</span>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${mission.done ? "text-white/40 line-through" : "text-white/80"}`}>
                {mission.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="xp-bar flex-1" style={{ height: "3px" }}>
                  <motion.div
                    className="xp-bar-fill"
                    style={{ background: mission.color, height: "100%" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${mission.progress}%` }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <span className="text-xs" style={{ color: mission.color }}>+{mission.xp} XP</span>
              </div>
            </div>
            {mission.done ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            ) : (
              <motion.div
                className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                style={{ borderColor: "rgba(255,255,255,0.15)" }}
                whileHover={{ borderColor: mission.color, scale: 1.1 }}
              >
                <Play className="w-2.5 h-2.5 text-white/20 ml-0.5" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
