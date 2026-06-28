"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { AlertTriangle, TrendingDown, Clock, BookX, Frown, ArrowDown } from "lucide-react";

const PROBLEMS = [
  {
    stat: "70%",
    label: "of students lose momentum after the first month",
    icon: TrendingDown,
    color: "#f43f5e",
  },
  {
    stat: "45%",
    label: "of online courses have completion rates below 15%",
    icon: BookX,
    color: "#f97316",
  },
  {
    stat: "1 in 3",
    label: "students experience academic burnout every semester",
    icon: AlertTriangle,
    color: "#f59e0b",
  },
  {
    stat: "0%",
    label: "of traditional platforms proactively reach out when you struggle",
    icon: Frown,
    color: "#8b5cf6",
  },
];

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section className="section-padding relative z-10" ref={ref}>
      <div className="section-container">
        <motion.div className="text-center mb-16" style={{ opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              style={{ border: "1px solid rgba(244,63,94,0.2)" }}
            >
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span className="text-sm font-medium text-rose-300">The Problem</span>
            </div>
            <h2
              className="font-display font-black text-white mb-4"
              style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}
            >
              Millions of Students Start Learning.
              <br />
              <span className="gradient-text-warm">Most Never Finish.</span>
            </h2>
            <p className="text-white/45 text-lg max-w-2xl mx-auto leading-relaxed">
              Traditional education systems only measure marks — not motivation. They show you where you failed,
              but never help you recover. That&apos;s exactly what SPURTI AI was built to fix.
            </p>
          </motion.div>
        </motion.div>

        {/* Problem stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {PROBLEMS.map((p, i) => (
            <motion.div
              key={i}
              className="glass-card p-6 flex items-start gap-4"
              style={{ border: `1px solid ${p.color}15` }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}
              >
                <p.icon className="w-6 h-6" style={{ color: p.color }} />
              </div>
              <div>
                <p className="font-display font-black text-3xl mb-1" style={{ color: p.color }}>
                  {p.stat}
                </p>
                <p className="text-white/55 leading-relaxed">{p.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transition to solution */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <p className="text-white/30 text-lg mb-4">But there&apos;s a better way.</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-6 h-6 text-blue-400 mx-auto" />
          </motion.div>
          <div className="mt-6">
            <span
              className="inline-block font-display font-black text-4xl gradient-text"
              style={{ letterSpacing: "-0.02em" }}
            >
              Introducing SPURTI AI →
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
