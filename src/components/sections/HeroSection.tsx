"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import MetricBadge from "@/components/ui/MetricBadge";
import AnimatedGridBackground from "@/components/ui/AnimatedGridBackground";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center pt-20 overflow-hidden bg-white">
      <AnimatedGridBackground />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Text content */}
          <div>
            <div className="mb-6">
              <AnimatedText
                text="Emerson King"
                as="h1"
                className="text-5xl font-bold tracking-tight text-zinc-900 md:text-7xl"
                staggerDelay={0.04}
              />
            </div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-lg text-zinc-500 md:text-xl"
            >
              Computer Engineering at the{" "}
              <span className="text-zinc-900 font-medium">University of Miami</span>
            </motion.p>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
              className="mt-4 max-w-md text-base leading-relaxed text-zinc-400"
            >
              Building at the intersection of software engineering, research, and AI.
              Passionate about creating technology that drives real-world impact.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 1.0 },
                },
              }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <MetricBadge value="3.94" label="GPA" />
              <MetricBadge value="Presidential Scholar" />
              <MetricBadge value="Full-Stack Developer" />
            </motion.div>

            <motion.a
              href="mailto:emk233@miami.edu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-8 inline-block text-sm text-zinc-400 transition-colors hover:text-zinc-900"
            >
              emk233 [at] miami [dot] edu
            </motion.a>
          </div>

          {/* Profile image placeholder */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative h-72 w-72 overflow-hidden rounded-2xl bg-zinc-100 shadow-lg md:h-96 md:w-96">
              <div className="flex h-full w-full items-center justify-center text-zinc-300">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-zinc-300" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
