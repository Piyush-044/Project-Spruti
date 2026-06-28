"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { Users, TrendingUp, BookOpen, Clock, Award, Zap } from "lucide-react";

const STATS = [
  { value: 500, suffix: "K+", label: "Students Motivated", sub: "Across 150+ institutions", icon: Users, color: "#3b82f6" },
  { value: 95, suffix: "%", label: "Motivation Rate", sub: "Students stay consistent", icon: TrendingUp, color: "#8b5cf6" },
  { value: 89, suffix: "%", label: "Completion Rate", sub: "vs 35% industry average", icon: Award, color: "#06b6d4" },
  { value: 30, suffix: "M+", label: "Learning Sessions", sub: "Sessions logged and analyzed", icon: BookOpen, color: "#10b981" },
  { value: 2, suffix: "M+", label: "Study Hours", sub: "Focused study time logged", icon: Clock, color: "#f97316" },
  { value: 1, suffix: "M+", label: "Achievements Unlocked", sub: "Badges, certs & milestones", icon: Zap, color: "#ec4899" },
];

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative z-10">
      {/* Gradient divider */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(59,130,246,0.4), rgba(139,92,246,0.4), transparent)" }}
      />

      <div className="section-container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="font-display font-black text-white mb-4"
            style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}
          >
            Numbers That{" "}
            <span className="gradient-text">Tell the Story</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto">
            Real impact, real students, real results — powered by AI.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card relative overflow-hidden group"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -8 }}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 50% 50%, ${stat.color}08, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}20` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>

              {/* Number */}
              <div className="font-display font-black mb-1" style={{ fontSize: "2.5rem", color: stat.color, letterSpacing: "-0.03em" }}>
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                    separator=","
                  />
                ) : (
                  <span>0{stat.suffix}</span>
                )}
              </div>

              {/* Label */}
              <p className="font-semibold text-white text-base mb-1">{stat.label}</p>
              <p className="text-white/30 text-sm">{stat.sub}</p>

              {/* Bottom glow line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(to right, transparent, ${stat.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gradient divider bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(59,130,246,0.4), rgba(139,92,246,0.4), transparent)" }}
      />
    </section>
  );
}
