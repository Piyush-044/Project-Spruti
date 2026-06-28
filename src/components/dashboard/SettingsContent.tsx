"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Settings, Brain, Bell, Moon, Sun, Shield, Lock } from "lucide-react";
import { toast } from "sonner";

export default function SettingsContent() {
  const { theme, toggleTheme } = useApp();
  const [coachIntensity, setCoachIntensity] = useState(75);
  const [notifications, setNotifications] = useState(true);

  const saveSettings = () => {
    toast.success("Settings updated successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Settings</h1>
        <p className="text-white/40">Customize your SPURTI AI learning environment</p>
      </div>

      <div className="glass-card p-6 space-y-6" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
        {/* Theme Settings */}
        <div className="flex items-center justify-between flex-wrap gap-4 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div>
            <p className="text-sm font-semibold text-white">Visual Interface Theme</p>
            <p className="text-xs text-white/35">Toggle between dark and light modes dynamically</p>
          </div>
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl glass border-white/05 flex items-center justify-center hover:bg-white/10"
            data-cursor-hover
          >
            {theme === "dark" ? <Moon className="w-5 h-5 text-white/50" /> : <Sun className="w-5 h-5 text-amber-400" />}
          </button>
        </div>

        {/* Coach Settings */}
        <div className="space-y-3 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div>
            <p className="text-sm font-semibold text-white">AI Coach Intervention Intensity</p>
            <p className="text-xs text-white/35">Adjust how proactively the AI reviews your progress patterns</p>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="10"
              max="100"
              value={coachIntensity}
              onChange={e => setCoachIntensity(Number(e.target.value))}
              className="flex-1 accent-purple-500 bg-white/10 h-1 rounded-lg cursor-pointer"
            />
            <span className="text-xs text-purple-400 font-bold w-8 text-right">{coachIntensity}%</span>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="flex items-center justify-between flex-wrap gap-4 pb-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <div>
            <p className="text-sm font-semibold text-white">Streak Reminders</p>
            <p className="text-xs text-white/35">Proactive motivational pushes when streak is at risk</p>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`text-xs px-3.5 py-1.5 rounded-xl border transition-all ${
              notifications
                ? "bg-blue-500/20 border-blue-500/30 text-blue-400"
                : "glass border-white/05 text-white/30"
            }`}
            data-cursor-hover
          >
            {notifications ? "Enabled" : "Disabled"}
          </button>
        </div>

        <button
          onClick={saveSettings}
          className="btn-primary w-full justify-center text-sm py-2.5"
          data-cursor-hover
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
}
