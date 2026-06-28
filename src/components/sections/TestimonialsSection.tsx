"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Engineering Student, IIT Delhi",
    avatar: "PS",
    rating: 5,
    text: "SPURTI AI changed my life. I was about to drop my course after failing two quizzes. The AI noticed my mood drop and gave me the most encouraging recovery plan. I finished the course and got a placement!",
    color: "#3b82f6",
    badge: "Recovery Hero 🏆",
  },
  {
    name: "Arjun Mehta",
    role: "BCA Student, DU",
    avatar: "AM",
    rating: 5,
    text: "The gamification is absolutely addictive. My 45-day streak is something I'm genuinely proud of. The XP system and the AI twin made me feel like I was leveling up in real life.",
    color: "#8b5cf6",
    badge: "Consistency Master 🔥",
  },
  {
    name: "Sneha Patel",
    role: "Data Science Learner",
    avatar: "SP",
    rating: 5,
    text: "I love how the AI actually knows me. It remembers I struggle with statistics and always gives me extra encouragement before quizzes. It feels like having a personal tutor available 24/7.",
    color: "#06b6d4",
    badge: "Quiz Champion ⚡",
  },
  {
    name: "Ravi Kumar",
    role: "MCA Student, BITS Pilani",
    avatar: "RK",
    rating: 5,
    text: "The burnout detection feature is incredible. Before SPURTI, I used to crash and burn every semester. Now the AI catches my stress patterns early and adjusts my plan. Total game changer.",
    color: "#10b981",
    badge: "Focus Expert 🎯",
  },
  {
    name: "Ananya Roy",
    role: "MBA Student, IIM Bangalore",
    avatar: "AR",
    rating: 5,
    text: "As someone juggling MBA coursework with internship prep, the AI study planner is a lifesaver. It intelligently reorganizes my schedule when I fall behind without making me feel guilty.",
    color: "#f97316",
    badge: "Fast Learner ⚡",
  },
  {
    name: "Prof. Vikram Nair",
    role: "Professor, NIT Calicut",
    avatar: "VN",
    rating: 5,
    text: "The teacher analytics dashboard gives me insights I never had before. I can see exactly which students need support before they fall too far behind. It's genuinely transformed my teaching.",
    color: "#ec4899",
    badge: "Educator Excellence 🎓",
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof TESTIMONIALS[0] }) {
  return (
    <motion.div
      className="glass-card p-6 min-w-[340px] max-w-[340px] mx-4 flex-shrink-0"
      style={{ border: `1px solid ${testimonial.color}15` }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 mb-4 opacity-20" style={{ color: testimonial.color }} />

      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-white/65 text-sm leading-relaxed mb-6">"{testimonial.text}"</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${testimonial.color}60, ${testimonial.color}30)`,
            border: `1px solid ${testimonial.color}30`,
          }}
        >
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-semibold text-white text-sm">{testimonial.name}</p>
          <p className="text-white/35 text-xs">{testimonial.role}</p>
        </div>
        <div
          className="ml-auto text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
          style={{ background: `${testimonial.color}15`, color: testimonial.color, border: `1px solid ${testimonial.color}20` }}
        >
          {testimonial.badge}
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-80px" });

  const allTestimonials = [...TESTIMONIALS, ...TESTIMONIALS]; // duplicate for seamless loop

  return (
    <section id="testimonials" className="section-padding relative z-10 overflow-hidden">
      <div className="section-container mb-16">
        <motion.div
          ref={titleRef}
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            style={{ border: "1px solid rgba(251,191,36,0.2)" }}
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-amber-300">Student Stories</span>
          </div>
          <h2
            className="font-display font-black gradient-text mb-4"
            style={{ fontSize: "clamp(2rem,4vw,3.5rem)", letterSpacing: "-0.02em" }}
          >
            Changing Lives, One Session at a Time
          </h2>
          <p className="text-white/45 text-lg max-w-2xl mx-auto">
            Real stories from students and teachers who transformed their learning with SPURTI AI.
          </p>
        </motion.div>
      </div>

      {/* Infinite marquee row 1 */}
      <div className="relative mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #050816, transparent)" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #050816, transparent)" }}
        />
        <div className="flex" style={{ animation: "marquee 40s linear infinite" }}>
          {allTestimonials.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} testimonial={t} />
          ))}
        </div>
      </div>

      {/* Infinite marquee row 2 (reversed) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #050816, transparent)" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #050816, transparent)" }}
        />
        <div className="flex" style={{ animation: "marqueeReverse 40s linear infinite" }}>
          {[...allTestimonials].reverse().map((t, i) => (
            <TestimonialCard key={`row2-${i}`} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
