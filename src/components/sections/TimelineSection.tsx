"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, Circle, AlertTriangle, Users, BookOpen, Award, TrendingUp } from "lucide-react";

const TIMELINE_STEPS = [
  {
    id: 1,
    icon: "🎓",
    title: "Student Joins",
    description: "Signs up and SPURTI AI creates their personalized learning profile instantly.",
    status: "completed",
    side: "left",
    color: "#3b82f6",
  },
  {
    id: 2,
    icon: "📚",
    title: "Starts Learning",
    description: "Begins their first course. AI generates an adaptive study plan based on their goals and schedule.",
    status: "completed",
    side: "right",
    color: "#8b5cf6",
  },
  {
    id: 3,
    icon: "🔥",
    title: "Builds a Streak",
    description: "Daily consistency unlocks XP, badges, and achievement milestones. The gamification kicks in!",
    status: "completed",
    side: "left",
    color: "#f97316",
  },
  {
    id: 4,
    icon: "⚡",
    title: "Faces Challenges",
    description: "Life happens. The student misses a few days. Traditional platforms just show lower marks.",
    status: "warning",
    side: "right",
    color: "#f59e0b",
  },
  {
    id: 5,
    icon: "🤖",
    title: "AI Notices Low Engagement",
    description: "SPURTI AI detects the drop in activity, mood shifts, and burnout signals — and acts immediately.",
    status: "warning",
    side: "left",
    color: "#f43f5e",
  },
  {
    id: 6,
    icon: "🎯",
    title: "Recovery Mission Generated",
    description: "A personalized recovery plan with small wins, easy tasks, and encouraging messages is launched.",
    status: "active",
    side: "right",
    color: "#06b6d4",
  },
  {
    id: 7,
    icon: "💪",
    title: "Student Regains Momentum",
    description: "Step by step, the student rebuilds their streak. Their AI Twin evolves as they grow stronger.",
    status: "upcoming",
    side: "left",
    color: "#10b981",
  },
  {
    id: 8,
    icon: "🏆",
    title: "Completes Learning Journey",
    description: "Course completed! Certificate earned, badge unlocked. A real achievement worth celebrating.",
    status: "upcoming",
    side: "right",
    color: "#f59e0b",
  },
  {
    id: 9,
    icon: "🎉",
    title: "Celebrate & Grow",
    description: "SPURTI AI celebrates the win, generates a summary of the journey, and sets the next goal.",
    status: "upcoming",
    side: "left",
    color: "#ec4899",
  },
];

function TimelineStep({ step, index }: { step: typeof TIMELINE_STEPS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const isLeft = step.side === "left";

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-center gap-8 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Content card */}
      <div className={`flex-1 ${isLeft ? "text-right" : "text-left"}`}>
        <motion.div
          className="glass-card p-5 inline-block max-w-sm w-full"
          style={{ border: `1px solid ${step.color}20` }}
          whileHover={{ scale: 1.02, y: -2 }}
        >
          {/* Status badge */}
          <div className={`flex items-center gap-2 mb-3 ${isLeft ? "justify-end" : "justify-start"}`}>
            <span
              className="text-xs px-2.5 py-1 rounded-full font-semibold"
              style={{
                background: `${step.color}15`,
                color: step.color,
                border: `1px solid ${step.color}25`,
              }}
            >
              {step.status === "completed" ? "✓ Done" :
               step.status === "warning" ? "⚠ Challenge" :
               step.status === "active" ? "● Active" : "○ Upcoming"}
            </span>
          </div>
          <h3 className="font-display font-bold text-white text-base mb-2">{step.title}</h3>
          <p className="text-white/45 text-sm leading-relaxed">{step.description}</p>
        </motion.div>
      </div>

      {/* Center node */}
      <div className="flex-shrink-0 flex flex-col items-center z-10">
        <motion.div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl relative"
          style={{
            background: `${step.color}20`,
            border: `2px solid ${step.color}40`,
            boxShadow: `0 0 20px ${step.color}20`,
          }}
          animate={
            step.status === "active"
              ? {
                  boxShadow: [`0 0 20px ${step.color}40`, `0 0 40px ${step.color}70`, `0 0 20px ${step.color}40`],
                  scale: [1, 1.05, 1],
                }
              : {}
          }
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
        >
          {step.icon}
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />
    </motion.div>
  );
}

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="section-padding relative z-10">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={titleRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ border: "1px solid rgba(6,182,212,0.2)" }}
          >
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">The Learning Journey</span>
          </div>
          <h2 className="font-display font-black text-white mb-4" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}>
            Every Journey Has a Story.
            <br />
            <span className="gradient-text">We Make Sure It Has a Happy Ending.</span>
          </h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto">
            From enrollment to certification — SPURTI AI is there at every step, every challenge, every comeback.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <motion.div
              className="w-full origin-top"
              style={{
                height: lineHeight,
                background: "linear-gradient(to bottom, #3b82f6, #8b5cf6, #06b6d4, #10b981)",
              }}
            />
          </div>

          <div className="space-y-12">
            {TIMELINE_STEPS.map((step, i) => (
              <TimelineStep key={step.id} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
