"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";
import { Sparkles, User, Shield, Brain, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher">("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login(name, email, selectedRole);
      setIsLoading(false);

      if (selectedRole === "student") {
        router.push("/dashboard");
      } else {
        router.push("/teacher");
      }
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-bg-primary overflow-hidden px-4">
      {/* Aurora orbs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md glass-card p-8 space-y-6"
        style={{ border: "1px solid rgba(59,130,246,0.15)" }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4" data-cursor-hover>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "radial-gradient(circle, rgba(139,92,246,0.8), rgba(59,130,246,0.6))",
                boxShadow: "0 0 20px rgba(139,92,246,0.4)",
              }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-black text-xl gradient-text">SPURTI AI</span>
          </Link>
          <h2 className="text-white text-lg font-semibold">Welcome Back</h2>
          <p className="text-white/40 text-xs">Enter credentials to enter your learning command center</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Role selector tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl glass border border-white/05">
            <button
              type="button"
              onClick={() => setSelectedRole("student")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                selectedRole === "student"
                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  : "text-white/40 hover:text-white"
              }`}
              data-cursor-hover
            >
              <User className="w-4 h-4" />
              Student
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole("teacher")}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                selectedRole === "teacher"
                  ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                  : "text-white/40 hover:text-white"
              }`}
              data-cursor-hover
            >
              <Shield className="w-4 h-4" />
              Teacher
            </button>
          </div>

          {/* Name input */}
          <div className="space-y-1">
            <label className="text-xs text-white/40 block">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-inherit placeholder-white/20 outline-none focus:border-blue-500/40"
            />
          </div>

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-xs text-white/40 block">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@university.edu"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-inherit placeholder-white/20 outline-none focus:border-blue-500/40"
            />
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-xs text-white/40 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-inherit placeholder-white/20 outline-none focus:border-blue-500/40"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full justify-center text-sm py-3 mt-2 flex items-center gap-2"
            data-cursor-hover
          >
            {isLoading ? (
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            ) : (
              <>
                Sign In
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick simulation helper for judges */}
        <div className="p-4 glass rounded-xl text-center space-y-3" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-[10px] text-purple-400 font-semibold">⚡ Judge / Presentation Sandbox Helper</p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                login("Rahul Sharma", "rahul@university.edu", "student");
                router.push("/dashboard");
              }}
              className="flex-1 text-[10px] py-1.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all"
              data-cursor-hover
            >
              Simulate Student Login
            </button>
            <button
              onClick={() => {
                login("Professor Nair", "vikram.nair@nitc.ac.in", "teacher");
                router.push("/teacher");
              }}
              className="flex-1 text-[10px] py-1.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500/20 transition-all"
              data-cursor-hover
            >
              Simulate Teacher Login
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
