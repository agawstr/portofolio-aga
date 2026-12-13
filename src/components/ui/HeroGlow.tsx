"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function HeroGlow() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, 70]);
  const y2 = useTransform(scrollY, [0, 600], [0, -45]);
  const reduce = useReducedMotion();

  return (
    <>
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <motion.div
        aria-hidden="true"
        style={{
          y: reduce ? 0 : y1,
          background: "radial-gradient(ellipse at center, rgb(var(--accent) / 0.18) 0%, transparent 68%)",
        }}
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[440px] w-[760px] -translate-x-1/2"
      />
      <motion.div
        aria-hidden="true"
        style={{
          y: reduce ? 0 : y2,
          background: "radial-gradient(ellipse at center, rgb(14 165 233 / 0.11) 0%, transparent 70%)",
        }}
        className="pointer-events-none absolute right-0 top-20 -z-10 h-[320px] w-[420px]"
      />
    </>
  );
}
