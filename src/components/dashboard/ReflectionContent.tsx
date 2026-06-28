"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, Brain, Check, Calendar } from "lucide-react";

interface Reflection {
  id: number;
  date: string;
  learned: string;
  challenge: string;
  mood: string;
  insights: string;
}

const PAST_REFLECTIONS: Reflection[] = [
  {
    id: 1,
    date: "June 26, 2026",
    learned: "Mastered basic database schemas and tables.",
    challenge: "Felt slightly confused about keys.",
    mood: "Focused 🎯",
    insights: "AI Coach suggested practicing with draw.io first.",
  },
  {
    id: 2,
    date: "June 27, 2026",
    learned: "Wrote complex multi-table SQL queries.",
    challenge: "Struggled with syntax errors.",
    mood: "Neutral 😐",
    insights: "Consistent effort is paying off. Re-run syntax check.",
  }
];

export default function ReflectionContent() {
  const [learned, setLearned] = useState("");
  const [challenge, setChallenge] = useState("");
  const [mood, setMood] = useState("Focused 🎯");
  const [reflections, setReflections] = useState<Reflection[]>(PAST_REFLECTIONS);
  const [isGenerating, setIsGenerating] = useState(false);

  const saveReflection = () => {
    if (!learned.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      const newRef: Reflection = {
        id: Date.now(),
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        learned,
        challenge,
        mood,
        insights: "💡 AI Insight: Great reflection! You identified key pain points. I suggest doing a 5-minute review session tomorrow on the topics you flagged.",
      };
      setReflections(prev => [newRef, ...prev]);
      setLearned("");
      setChallenge("");
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display font-black text-2xl text-white mb-1">Reflection Journal</h1>
        <p className="text-white/40">Log learning patterns and unlock weekly summaries</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-6 space-y-4" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
            <p className="font-semibold text-white text-sm mb-3">Today&apos;s Reflections</p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">What did you learn today?</label>
                <textarea
                  value={learned}
                  onChange={e => setLearned(e.target.value)}
                  placeholder="Today I built custom queries..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-inherit placeholder-white/20 outline-none focus:border-blue-500/40"
                />
              </div>

              <div>
                <label className="text-xs text-white/40 mb-1.5 block">What challenged you?</label>
                <textarea
                  value={challenge}
                  onChange={e => setChallenge(e.target.value)}
                  placeholder="I struggled with joining three tables..."
                  rows={2}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-inherit placeholder-white/20 outline-none focus:border-blue-500/40"
                />
              </div>

              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Mood State</label>
                <div className="flex gap-2 flex-wrap">
                  {["Focused 🎯", "Happy 😊", "Neutral 😐", "Tired ☕", "Stressed 😫"].map(m => (
                    <button
                      key={m}
                      onClick={() => setMood(m)}
                      className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
                        mood === m ? "bg-blue-500/20 border-blue-500/30 text-blue-400" : "glass border-white/05 text-white/40"
                      }`}
                      data-cursor-hover
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={saveReflection}
              disabled={isGenerating || !learned.trim()}
              className="btn-primary w-full justify-center text-sm py-2.5 flex items-center gap-2 mt-4"
              data-cursor-hover
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                  Generating AI Insights...
                </>
              ) : (
                "Save Reflection & Generate Insight"
              )}
            </button>
          </div>
        </div>

        {/* History / Insights */}
        <div className="space-y-4">
          <div className="glass-card p-5" style={{ border: "1px solid rgba(139,92,246,0.15)" }}>
            <p className="font-semibold text-white text-sm mb-3">AI Coach Summary</p>
            <p className="text-xs text-white/60 leading-relaxed">
              Based on your last 3 reflections, you show high focus in SQL but have moderate cognitive load on Normalization. Consider scheduling extra rest breaks.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-semibold text-white/45 text-xs uppercase tracking-wider">Past Reflections</p>
            <div className="space-y-3">
              {reflections.map(r => (
                <div key={r.id} className="glass-card p-4 space-y-2" style={{ border: "1px solid rgba(255,255,255,0.04)" }}>
                  <div className="flex items-center justify-between text-xs text-white/30">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {r.date}
                    </span>
                    <span>{r.mood}</span>
                  </div>
                  <p className="text-xs text-white/80 font-medium">Learned: {r.learned}</p>
                  {r.challenge && <p className="text-xs text-white/40">Challenge: {r.challenge}</p>}
                  <div className="pt-2 text-xs text-purple-400 font-medium" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                    {r.insights}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
