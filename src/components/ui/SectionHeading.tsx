"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  dark?: boolean;
}

export default function SectionHeading({ title, subtitle, className, dark }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={cn("mb-12", className)}>
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: 48 } : { width: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className={cn("mb-4 h-1 rounded-full", dark ? "bg-white" : "bg-zinc-900")}
      />
      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.1 }}
        className={cn(
          "text-3xl md:text-4xl font-bold tracking-tight",
          dark ? "text-white" : "text-zinc-900"
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
          className={cn("mt-3 text-lg", dark ? "text-zinc-400" : "text-zinc-500")}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
