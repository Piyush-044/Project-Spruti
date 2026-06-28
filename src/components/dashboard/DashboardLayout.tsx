"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Map, Brain, Calendar, Target, Trophy,
  BarChart2, BookOpen, Users, Medal, User, Settings,
  Sparkles, ChevronRight, Zap, Bell, Search, Sun, Moon,
  Command, Plus, Clock, Flame, LogOut
} from "lucide-react";
import AIOrb from "@/components/ui/AIOrb";
import { useApp } from "@/context/AppContext";
import { useRouter } from "next/navigation";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Map, label: "Learning Journey", href: "/dashboard/journey" },
  { icon: Brain, label: "AI Coach", href: "/dashboard/ai-coach" },
  { icon: Calendar, label: "Study Planner", href: "/dashboard/planner" },
  { icon: Clock, label: "Focus Timer", href: "/dashboard/focus" },
  { icon: Target, label: "Daily Missions", href: "/dashboard/missions" },
  { icon: Trophy, label: "Achievements", href: "/dashboard/achievements" },
  { icon: BarChart2, label: "Analytics", href: "/dashboard/analytics" },
  { icon: BookOpen, label: "Reflection", href: "/dashboard/reflection" },
  { icon: Users, label: "Community", href: "/dashboard/community" },
  { icon: Medal, label: "Leaderboard", href: "/dashboard/leaderboard" },
  { icon: User, label: "Profile", href: "/dashboard/profile" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

function Sidebar() {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const { currentUser } = useApp();

  const userName = currentUser ? currentUser.name : "Rahul Sharma";
  const userLevel = currentUser ? currentUser.level : 7;
  const userStreak = currentUser ? currentUser.streak : 15;
  const userXP = currentUser ? currentUser.xp : 2450;

  const nextLevelThreshold = userLevel * 500;
  const prevLevelThreshold = (userLevel - 1) * 500;
  const levelProgress = ((userXP - prevLevelThreshold) / 500) * 100;

  return (
    <motion.aside
      className="fixed left-4 top-4 bottom-4 z-40 flex flex-col rounded-3xl overflow-hidden"
      animate={{ width: isExpanded ? 220 : 72 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      style={{
        background: "rgba(10,15,46,0.8)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(59,130,246,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
            boxShadow: "0 0 20px rgba(139,92,246,0.4)",
          }}
        >
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-display font-bold gradient-text whitespace-nowrap"
            >
              SPURTI AI
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-none">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} data-cursor-hover>
              <motion.div
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative"
                style={{
                  background: isActive ? "rgba(59,130,246,0.12)" : "transparent",
                  border: isActive ? "1px solid rgba(59,130,246,0.2)" : "1px solid transparent",
                }}
                whileHover={{ x: 2 }}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full"
                    style={{ background: "#3b82f6", boxShadow: "0 0 8px rgba(59,130,246,0.6)" }}
                  />
                )}

                <item.icon
                  className="w-5 h-5 flex-shrink-0 transition-colors"
                  style={{ color: isActive ? "#3b82f6" : "rgba(255,255,255,0.35)" }}
                />
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                      style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.45)" }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User profile bottom */}
      <div className="p-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                boxShadow: "0 0 12px rgba(59,130,246,0.4)",
              }}
            >
              {userName[0]}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-bg-secondary" />
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-white truncate">{userName}</p>
                <div className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-400" />
                  <span className="text-xs text-white/35">Level {userLevel} · {userStreak}🔥</span>
                </div>
                {/* XP bar */}
                <div className="xp-bar mt-1">
                  <div className="xp-bar-fill" style={{ width: `${Math.max(0, Math.min(100, levelProgress))}%` }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}

function TopNav() {
  const { theme, toggleTheme, role, logout, currentUser } = useApp();
  const router = useRouter();

  const userXP = currentUser ? currentUser.xp : 2450;
  const userStreak = currentUser ? currentUser.streak : 15;
  const userName = currentUser ? currentUser.name : "Professor Nair";

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 right-4 left-24 z-30 flex items-center gap-3 px-5 py-3 rounded-2xl"
      style={{
        background: "rgba(10,15,46,0.8)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
    >
      {/* Search */}
      <div
        className="flex items-center gap-2 flex-1 max-w-sm px-3 py-2 rounded-xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
        data-cursor-hover
      >
        <Search className="w-4 h-4 text-white/30" />
        <input
          placeholder="Search anything..."
          className="flex-1 bg-transparent text-sm text-white placeholder-white/25 outline-none"
        />
        <div
          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-xs text-white/25"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <Command className="w-3 h-3" />
          K
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Role switcher indicator */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass border border-white/05 mr-2">
          <span className="text-[10px] text-white/40 uppercase tracking-widest">Active Role:</span>
          <span className={`text-[10px] font-bold uppercase tracking-wider ${role === "student" ? "text-blue-400" : "text-purple-400"}`}>
            {role}
          </span>
        </div>

        {/* Streak */}
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl"
          style={{ background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}
        >
          <Flame className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-semibold text-orange-400">{userStreak}</span>
        </div>

        {/* XP */}
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl"
          style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)" }}
        >
          <Zap className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-semibold text-purple-400">{userXP} XP</span>
        </div>

        {/* Notifications */}
        <button
          className="relative w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
          data-cursor-hover
        >
          <Bell className="w-4 h-4 text-white/50" />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 border border-bg-secondary" />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
          data-cursor-hover
        >
          {theme === "dark" ? <Moon className="w-4 h-4 text-white/50" /> : <Sun className="w-4 h-4 text-amber-400" />}
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-rose-500/10 hover:border-rose-500/30 transition-all border border-transparent"
          title="Logout"
          data-cursor-hover
        >
          <LogOut className="w-4 h-4 text-rose-400/80 hover:text-rose-400" />
        </button>

        {/* Profile */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            boxShadow: "0 0 12px rgba(59,130,246,0.3)",
          }}
          data-cursor-hover
        >
          {userName[0]}
        </div>
      </div>
    </motion.header>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "#050816" }}>
      {/* Aurora background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 20% 20%, rgba(59,130,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(139,92,246,0.06) 0%, transparent 50%)",
          }}
        />
      </div>

      <Sidebar />
      <TopNav />

      {/* Main content */}
      <main className="pl-28 pr-6 pt-24 pb-8 relative z-10 min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </main>

      <AIOrb />
    </div>
  );
}
