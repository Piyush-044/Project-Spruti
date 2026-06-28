"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Coffee, Brain, Zap, Clock, TrendingUp, Award } from "lucide-react";

type Mode = "focus" | "short" | "long" | "deep";

const MODES: { id: Mode; label: string; duration: number; color: string; icon: typeof Play }[] = [
  { id: "focus", label: "Focus", duration: 25, color: "#3b82f6", icon: Brain },
  { id: "short", label: "Short Break", duration: 5, color: "#10b981", icon: Coffee },
  { id: "long", label: "Long Break", duration: 15, color: "#8b5cf6", icon: Coffee },
  { id: "deep", label: "Deep Work", duration: 90, color: "#f97316", icon: Zap },
];

export default function FocusTimerPage() {
  const [mode, setMode] = useState<Mode>("focus");
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [sessions, setSessions] = useState(0);
  const [totalFocusMin, setTotalFocusMin] = useState(142);
  const intervalRef = useRef<NodeJS.Timeout>();

  const currentMode = MODES.find(m => m.id === mode)!;
  const totalSeconds = currentMode.duration * 60;
  const progress = 1 - timeLeft / totalSeconds;
  const circumference = 2 * Math.PI * 110;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setSessions(s => s + 1);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setIsRunning(false);
    setTimeLeft(MODES.find(m => m.id === newMode)!.duration * 60);
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(currentMode.duration * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Focus Timer</h1>
        <p className="text-white/40">Premium Pomodoro experience with AI productivity insights</p>
      </div>

      {/* Mode selector */}
      <div className="flex gap-3 flex-wrap">
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => switchMode(m.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all"
            style={{
              background: mode === m.id ? `${m.color}15` : "rgba(255,255,255,0.03)",
              border: `1px solid ${mode === m.id ? m.color + "40" : "rgba(255,255,255,0.06)"}`,
              color: mode === m.id ? m.color : "rgba(255,255,255,0.4)",
            }}
            data-cursor-hover
          >
            <m.icon className="w-4 h-4" />
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Timer */}
        <motion.div
          className="glass-card p-8 flex flex-col items-center"
          style={{ border: `1px solid ${currentMode.color}20` }}
        >
          {/* Circular timer */}
          <div className="relative w-64 h-64 mb-8">
            {/* Background rings */}
            <svg className="w-full h-full -rotate-90 absolute inset-0" viewBox="0 0 264 264">
              <circle cx="132" cy="132" r="110" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="12" />
              <motion.circle
                cx="132" cy="132" r="110"
                fill="none"
                stroke={currentMode.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                transition={{ duration: 0.5 }}
                style={{ filter: `drop-shadow(0 0 8px ${currentMode.color})` }}
              />
            </svg>

            {/* Inner liquid effect */}
            <motion.div
              className="absolute inset-6 rounded-full"
              style={{
                background: `radial-gradient(circle at 40% 40%, ${currentMode.color}20, ${currentMode.color}05)`,
              }}
              animate={
                isRunning
                  ? { scale: [1, 1.03, 1], opacity: [0.6, 1, 0.6] }
                  : { scale: 1 }
              }
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Time display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                className="font-display font-black"
                style={{ fontSize: "3.5rem", letterSpacing: "-0.03em", color: currentMode.color }}
                animate={isRunning ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </motion.div>
              <p className="text-white/30 text-sm">{currentMode.label}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={reset}
              className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors"
              data-cursor-hover
            >
              <RotateCcw className="w-5 h-5 text-white/50" />
            </button>
            <motion.button
              onClick={() => setIsRunning(!isRunning)}
              className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold"
              style={{
                background: `linear-gradient(135deg, ${currentMode.color}, ${currentMode.color}bb)`,
                boxShadow: `0 0 30px ${currentMode.color}40`,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={isRunning ? { boxShadow: [`0 0 30px ${currentMode.color}40`, `0 0 50px ${currentMode.color}70`, `0 0 30px ${currentMode.color}40`] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              data-cursor-hover
            >
              {isRunning ? <Pause className="w-7 h-7 text-white" /> : <Play className="w-7 h-7 text-white ml-1" />}
            </motion.button>
          </div>

          {/* Session dots */}
          <div className="flex gap-2 mt-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full transition-all"
                style={{
                  background: i < sessions % 4 ? currentMode.color : "rgba(255,255,255,0.1)",
                  boxShadow: i < sessions % 4 ? `0 0 8px ${currentMode.color}` : "none",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats & AI tips */}
        <div className="space-y-4">
          {/* Today stats */}
          <div className="glass-card p-5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white/70 text-sm mb-4">Today&apos;s Focus Stats</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Focus Time", value: `${Math.floor(totalFocusMin / 60)}h ${totalFocusMin % 60}m`, icon: Clock, color: "#3b82f6" },
                { label: "Sessions", value: sessions.toString(), icon: Award, color: "#8b5cf6" },
                { label: "Focus Score", value: "87%", icon: TrendingUp, color: "#10b981" },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: `${stat.color}15` }}>
                    <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                  <p className="font-bold text-white text-lg">{stat.value}</p>
                  <p className="text-white/30 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI productivity tip */}
          <div className="glass-card p-5" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "rgba(139,92,246,0.2)" }}>
                <Brain className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <span className="text-xs font-medium text-purple-400">AI Focus Insight</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your peak focus window is between <strong className="text-white">9-11am</strong>. 
              You complete tasks 34% faster during this time. Consider scheduling your hardest tasks 
              in this window for maximum productivity! 🧠
            </p>
          </div>

          {/* Weekly heatmap preview */}
          <div className="glass-card p-5" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white/70 text-sm mb-3">Weekly Focus Heatmap</p>
            <div className="grid grid-cols-7 gap-1.5">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <div key={i} className="text-center">
                  <p className="text-xs text-white/25 mb-1.5">{d}</p>
                  {[...Array(4)].map((_, j) => {
                    const intensity = Math.random();
                    return (
                      <div
                        key={j}
                        className="w-full aspect-square rounded-sm mb-1"
                        style={{
                          background: intensity > 0.7 ? "#3b82f6" : intensity > 0.4 ? "#3b82f640" : "rgba(255,255,255,0.04)",
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
