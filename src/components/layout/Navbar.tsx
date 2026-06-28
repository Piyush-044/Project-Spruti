"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X, ChevronRight, Zap } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "AI", href: "#ai" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Teachers", href: "#teachers" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("/");

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      setIsScrolled(y > 40);
    });
    return unsubscribe;
  }, [scrollY]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
      >
        <motion.div
          className="relative flex items-center w-full max-w-6xl rounded-2xl px-6 py-3 transition-all duration-500"
          style={{
            background: isScrolled
              ? "rgba(5,8,22,0.85)"
              : "rgba(5,8,22,0.4)",
            backdropFilter: isScrolled ? "blur(32px)" : "blur(16px)",
            WebkitBackdropFilter: isScrolled ? "blur(32px)" : "blur(16px)",
            border: isScrolled
              ? "1px solid rgba(59,130,246,0.15)"
              : "1px solid rgba(255,255,255,0.06)",
            boxShadow: isScrolled
              ? "0 8px 32px rgba(0,0,0,0.5)"
              : "none",
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mr-8" data-cursor-hover>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
                boxShadow: "0 0 20px rgba(139,92,246,0.4)",
              }}
            >
              <Sparkles className="w-4.5 h-4.5 text-white" />
            </div>
            <span
              className="font-display font-bold text-lg gradient-text"
              style={{ letterSpacing: "-0.02em" }}
            >
              SPURTI AI
            </span>
          </Link>

          {/* Desktop Nav Items - Center */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                data-cursor-hover
                className="relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-xl group"
                style={{ color: activeSection === item.href ? "#fff" : "rgba(255,255,255,0.5)" }}
                onClick={() => setActiveSection(item.href)}
              >
                <span className="relative z-10 group-hover:text-white transition-colors">
                  {item.label}
                </span>
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  initial={false}
                  style={{ background: "rgba(59,130,246,0.08)" }}
                  animate={{ opacity: activeSection === item.href ? 1 : 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </Link>
            ))}
          </div>

          {/* Right Buttons */}
          <div className="hidden lg:flex items-center gap-3 ml-8">
            <Link
              href="/login"
              data-cursor-hover
              className="text-sm font-medium px-4 py-2 rounded-xl transition-all text-white/60 hover:text-white hover:bg-white/5"
            >
              Login
            </Link>
            <Link
              href="/login"
              data-cursor-hover
              className="btn-primary btn-ripple text-sm py-2.5 px-5 flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden ml-auto p-2 rounded-xl glass"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            data-cursor-hover
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-4 right-4 z-40 glass-card p-6 rounded-2xl"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/05 transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <span className="font-medium">{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-white/30" />
                  </Link>
                </motion.div>
              ))}
              <div className="border-t border-white/05 pt-4 mt-2 flex flex-col gap-3">
                <Link href="/login" className="btn-secondary text-center">Login</Link>
                <Link href="/login" className="btn-primary text-center">
                  <Zap className="w-4 h-4" />
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
