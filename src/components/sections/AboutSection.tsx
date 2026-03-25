"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-zinc-50 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 md:px-8" ref={ref}>
        <SectionHeading title="About" />
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-lg leading-relaxed text-zinc-600 md:text-xl md:leading-relaxed"
        >
          I&apos;m a Computer Engineering student at the{" "}
          <span className="font-medium text-zinc-900">University of Miami</span>, where I
          received the Presidential Scholarship for academic excellence. My work spans from
          architecting web platforms and AI agents for cancer research at the{" "}
          <span className="font-medium text-zinc-900">Sylvester Cancer Center</span> to
          building consumer-facing products like{" "}
          <a
            href="https://teamdle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 transition-colors hover:decoration-zinc-900"
          >
            Teamdle
          </a>
          . I&apos;m driven by the belief that great engineering should solve real
          problems — whether that&apos;s standardizing research workflows across
          international labs or making sports trivia more fun. When I&apos;m not coding,
          you&apos;ll find me on the golf course or contributing to the ASME Lunabotics team.
        </motion.p>
      </div>
    </section>
  );
}
