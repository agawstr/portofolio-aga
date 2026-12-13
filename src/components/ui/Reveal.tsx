"use client";
import { motion, useReducedMotion } from "framer-motion";
export default function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "200px 0px" }} transition={{ duration: 0.38, delay: Math.min(delay, 0.1), ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
