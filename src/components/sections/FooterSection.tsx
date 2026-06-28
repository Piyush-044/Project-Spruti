"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Sparkles, Mail, ArrowRight, Heart, ExternalLink, Globe, MessageSquare, Video, GitBranch } from "lucide-react";

const FOOTER_LINKS = {
  Product: ["Features", "AI Modules", "Pricing", "Changelog", "Roadmap"],
  Students: ["Dashboard", "Learning Journey", "AI Coach", "Achievements", "Leaderboard"],
  Teachers: ["Analytics", "Student Insights", "Reports", "Announcements", "Mentor Hub"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
};

const SOCIAL_LINKS = [
  { icon: MessageSquare, label: "Twitter", href: "#" },
  { icon: GitBranch, label: "GitHub", href: "#" },
  { icon: Globe, label: "LinkedIn", href: "#" },
  { icon: Video, label: "Instagram", href: "#" },
  { icon: ExternalLink, label: "YouTube", href: "#" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <footer className="relative z-10 border-t" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
      {/* Newsletter banner */}
      <div className="section-container py-16">
        <motion.div
          ref={ref}
          className="glass-card p-10 text-center relative overflow-hidden mb-20"
          style={{ border: "1px solid rgba(59,130,246,0.15)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          {/* Background gradient */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(circle at center, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.1) 50%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              style={{ border: "1px solid rgba(59,130,246,0.2)" }}
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Stay Updated</span>
            </div>
            <h2 className="font-display font-black text-white mb-4" style={{ fontSize: "clamp(1.5rem,3vw,2.5rem)", letterSpacing: "-0.02em" }}>
              Join 500,000+ students on their{" "}
              <span className="gradient-text">learning journey</span>
            </h2>
            <p className="text-white/45 mb-8 max-w-md mx-auto">
              Get weekly AI-powered study tips, feature updates, and motivation directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email..."
                className="flex-1 px-5 py-3.5 rounded-2xl text-white placeholder-white/30 text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <Link href="#" className="btn-primary whitespace-nowrap" data-cursor-hover>
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Footer links grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
                  boxShadow: "0 0 20px rgba(139,92,246,0.4)",
                }}
              >
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-display font-bold text-lg gradient-text">SPURTI AI</span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-5">
              Your AI Learning Companion. Helping students stay motivated, consistent, and successful.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  data-cursor-hover
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:bg-white/10 hover:border-blue-500/30 transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                  aria-label={s.label}
                >
                  <s.icon className="w-4 h-4 text-white/50 hover:text-white transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white/70 text-sm mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      data-cursor-hover
                      className="text-white/35 text-sm hover:text-white transition-colors hover:translate-x-1 inline-block"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          <p className="text-white/25 text-sm">
            © 2025 SPURTI AI. Built with{" "}
            <Heart className="w-3.5 h-3.5 inline text-rose-400" />{" "}
            for students everywhere.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/25 text-sm hover:text-white/60 transition-colors"
                data-cursor-hover
              >
                {item}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
