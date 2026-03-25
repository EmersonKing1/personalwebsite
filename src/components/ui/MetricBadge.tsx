"use client";

import { motion } from "framer-motion";

interface MetricBadgeProps {
  value: string;
  label?: string;
}

export default function MetricBadge({ value, label }: MetricBadgeProps) {
  return (
    <motion.div
      variants={{
        hidden: { y: 20, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] },
        },
      }}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm"
    >
      <span>{value}</span>
      {label && <span className="text-zinc-300">·</span>}
      {label && <span className="text-zinc-500">{label}</span>}
    </motion.div>
  );
}
