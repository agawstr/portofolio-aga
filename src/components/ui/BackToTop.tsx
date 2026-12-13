"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom = y + window.innerHeight > document.documentElement.scrollHeight - 280;
      setShow(y > 500 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.2 }}
          className="glass fixed bottom-5 right-5 z-40 inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-fg shadow-lg transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp size={14} />
          <span className="hidden sm:inline">Top</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
