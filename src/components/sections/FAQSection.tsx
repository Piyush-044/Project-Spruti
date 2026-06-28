"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Is SPURTI AI only for Indian students?",
    a: "No! SPURTI AI is designed for students worldwide. While our initial launch focuses on Indian university students, the platform supports multiple languages and academic systems globally.",
  },
  {
    q: "How does the AI burnout detection work?",
    a: "SPURTI AI continuously analyzes patterns like study hours, quiz performance, mood logs, assignment completion, and session frequency. When it detects declining engagement combined with negative mood signals, it gently intervenes with encouragement and adjusts your workload — never with judgment.",
  },
  {
    q: "Can teachers track individual student progress?",
    a: "Yes! Teachers get a full AI Command Center with individual student timelines, burnout risk scores, engagement metrics, topic difficulty analysis, and AI-generated intervention suggestions — all in a beautiful, intuitive dashboard.",
  },
  {
    q: "What is the AI Learning Twin?",
    a: "Your AI Learning Twin is your digital learning identity. It evolves visually as you improve — from a dim, quiet avatar when you're struggling, to a glowing, confident figure when you're thriving. It's the signature feature of SPURTI AI and reflects your real learning journey.",
  },
  {
    q: "How is SPURTI AI different from other LMS platforms?",
    a: "Traditional platforms just store and display content. SPURTI AI actively monitors your emotional and academic state, generates personalized guidance daily, celebrates your wins, recovers you from setbacks, and makes learning genuinely enjoyable through gamification — all powered by AI.",
  },
  {
    q: "Is my data private and secure?",
    a: "Absolutely. SPURTI AI follows enterprise-grade security standards including encrypted data storage, JWT authentication, GDPR-compliant data handling, and transparent AI — every recommendation shows why it was generated and what data was used.",
  },
  {
    q: "Can I use SPURTI AI offline?",
    a: "Yes! SPURTI AI supports offline mode. You can download your notes, AI summaries, flashcards, and course materials. Everything syncs automatically when you're back online. It's built as a Progressive Web App (PWA) for native-app-like experience.",
  },
  {
    q: "Does SPURTI AI replace teachers?",
    a: "Never. SPURTI AI is built to empower teachers, not replace them. The AI handles motivation, consistency tracking, and personalized study plans — while teachers focus on what they do best: teaching, mentoring, and building relationships with students.",
  },
];

function FAQItem({ item, index }: { item: typeof FAQS[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      className="glass-card overflow-hidden"
      style={{
        border: isOpen ? "1px solid rgba(59,130,246,0.2)" : "1px solid rgba(255,255,255,0.06)",
        transition: "border-color 0.3s ease",
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left group"
        data-cursor-hover
      >
        <span className="font-semibold text-white/85 group-hover:text-white transition-colors pr-4">
          {item.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown
            className="w-5 h-5 transition-colors"
            style={{ color: isOpen ? "#3b82f6" : "rgba(255,255,255,0.3)" }}
          />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              className="px-6 pb-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              <p className="text-white/50 leading-relaxed pt-4">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="section-padding relative z-10">
      <div className="section-container max-w-3xl">
        <motion.div
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ border: "1px solid rgba(59,130,246,0.2)" }}
          >
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Frequently Asked</span>
          </div>
          <h2
            className="font-display font-black text-white mb-4"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.02em" }}
          >
            Got Questions?{" "}
            <span className="gradient-text">We Have Answers.</span>
          </h2>
          <p className="text-white/45 text-lg">
            Everything you need to know about SPURTI AI.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} item={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
