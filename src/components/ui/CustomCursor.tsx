"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX - 3}px`;
        dotRef.current.style.top = `${mouseY - 3}px`;
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, mouseX - 16, 0.12);
      ringY = lerp(ringY, mouseY - 16, 0.12);

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }

      animId = requestAnimationFrame(animate);
    };

    const onMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [data-cursor-hover], input, textarea, select, label")
      ) {
        setIsHovering(true);
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [data-cursor-hover], input, textarea, select, label")
      ) {
        setIsHovering(false);
      }
    };

    const onMouseOut = () => setIsVisible(false);
    const onMouseIn = () => setIsVisible(true);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseEnter);
    document.addEventListener("mouseout", onMouseLeave);
    document.addEventListener("mouseleave", onMouseOut);
    document.addEventListener("mouseenter", onMouseIn);

    animId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseEnter);
      document.removeEventListener("mouseout", onMouseLeave);
      document.removeEventListener("mouseleave", onMouseOut);
      document.removeEventListener("mouseenter", onMouseIn);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot pointer-events-none ${isVisible ? "opacity-100" : "opacity-0"} ${
          isHovering ? "scale-150" : "scale-100"
        }`}
        style={{ transition: "opacity 0.2s, transform 0.2s" }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring pointer-events-none ${isVisible ? "opacity-100" : "opacity-0"} ${
          isHovering ? "hovering" : ""
        }`}
        style={{ transition: "opacity 0.2s" }}
      />
    </>
  );
}
