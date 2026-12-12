"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function Curtain({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some", margin: "120px 0px" });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="relative h-full w-full"
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={reduce || inView ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
        transition={{ duration: 0.48, delay: Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
