import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary backgrounds
        bg: {
          primary: "var(--bg-primary)",
          secondary: "var(--bg-secondary)",
          surface: "var(--bg-surface)",
          overlay: "var(--bg-surface)",
        },
        // Brand colors
        brand: {
          blue: "#3b82f6",
          "blue-light": "#60a5fa",
          "blue-dark": "#1d4ed8",
          purple: "#8b5cf6",
          "purple-light": "#a78bfa",
          cyan: "#06b6d4",
          "cyan-light": "#22d3ee",
          emerald: "#10b981",
          rose: "#f43f5e",
          orange: "#f97316",
          amber: "#f59e0b",
          pink: "#ec4899",
        },
        // Glow colors
        glow: {
          blue: "rgba(59,130,246,0.5)",
          purple: "rgba(139,92,246,0.5)",
          cyan: "rgba(6,182,212,0.5)",
          emerald: "rgba(16,185,129,0.5)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3rem,8vw,6rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        display: ["clamp(2.5rem,6vw,4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        heading: ["clamp(2rem,4vw,3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        section: ["clamp(1.5rem,3vw,2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        subheading: ["clamp(1.125rem,2vw,1.5rem)", { lineHeight: "1.4" }],
        body: ["1rem", { lineHeight: "1.7" }],
        caption: ["0.875rem", { lineHeight: "1.5" }],
        tiny: ["0.75rem", { lineHeight: "1.4" }],
      },
      spacing: {
        "4.5": "1.125rem",
        "13": "3.25rem",
        "15": "3.75rem",
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        btn: "1rem",
        card: "1.5rem",
        dialog: "1.75rem",
        widget: "2rem",
        orb: "50%",
        input: "1.125rem",
      },
      backdropBlur: {
        xs: "4px",
        "4xl": "80px",
      },
      boxShadow: {
        "glow-blue": "0 0 20px rgba(59,130,246,0.4), 0 0 60px rgba(59,130,246,0.15)",
        "glow-purple": "0 0 20px rgba(139,92,246,0.4), 0 0 60px rgba(139,92,246,0.15)",
        "glow-cyan": "0 0 20px rgba(6,182,212,0.4), 0 0 60px rgba(6,182,212,0.15)",
        "glow-emerald": "0 0 20px rgba(16,185,129,0.4), 0 0 60px rgba(16,185,129,0.15)",
        "glow-sm": "0 0 10px rgba(59,130,246,0.3)",
        glass: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
        "glass-hover": "0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)",
        float: "0 25px 50px rgba(0,0,0,0.6)",
        premium: "0 32px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)",
      },
      animation: {
        "aurora": "aurora 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "spin-reverse": "spinReverse 12s linear infinite",
        "breathe": "breathe 4s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "count-up": "countUp 2s ease-out forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.8s ease forwards",
        "orb-idle": "orbIdle 4s ease-in-out infinite",
        "particle": "particle 3s linear infinite",
        "gradient-shift": "gradientShift 6s ease infinite",
        "border-spin": "borderSpin 4s linear infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "text-gradient": "textGradient 4s ease infinite",
        "wave": "wave 1.5s ease-in-out infinite",
        "morph": "morph 8s ease-in-out infinite",
        "energy-ring": "energyRing 3s linear infinite",
        "star-twinkle": "starTwinkle 3s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "marquee-reverse": "marqueeReverse 30s linear infinite",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { backgroundPosition: "0% 50%", backgroundSize: "200% 200%" },
          "50%": { backgroundPosition: "100% 50%", backgroundSize: "200% 200%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-12px) rotate(0.5deg)" },
          "66%": { transform: "translateY(-6px) rotate(-0.5deg)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(59,130,246,0.4), 0 0 60px rgba(59,130,246,0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(59,130,246,0.7), 0 0 100px rgba(59,130,246,0.3)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        countUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        orbIdle: {
          "0%": { transform: "scale(1) rotate(0deg)", filter: "blur(0px)" },
          "25%": { transform: "scale(1.03) rotate(1deg)", filter: "blur(0.5px)" },
          "75%": { transform: "scale(0.98) rotate(-1deg)", filter: "blur(0px)" },
          "100%": { transform: "scale(1) rotate(0deg)", filter: "blur(0px)" },
        },
        particle: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-100px) scale(0)", opacity: "0" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        borderSpin: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        textGradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        wave: {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.4)" },
        },
        morph: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
        },
        energyRing: {
          "0%": { strokeDashoffset: "283", transform: "rotate(-90deg)" },
          "100%": { strokeDashoffset: "0", transform: "rotate(270deg)" },
        },
        starTwinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        spinReverse: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
      },
      backgroundImage: {
        "aurora-gradient": "radial-gradient(ellipse at top left, rgba(59,130,246,0.3) 0%, transparent 50%), radial-gradient(ellipse at top right, rgba(139,92,246,0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom center, rgba(6,182,212,0.2) 0%, transparent 50%)",
        "mesh-gradient": "radial-gradient(at 40% 20%, rgba(59,130,246,0.15) 0, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.1) 0, transparent 50%), radial-gradient(at 0% 50%, rgba(6,182,212,0.1) 0, transparent 50%)",
        "glass-border": "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
        "brand-gradient": "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)",
        "hero-gradient": "linear-gradient(135deg, #050816 0%, #0a0f2e 50%, #050816 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
