"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialIcon from "@/components/ui/SocialIcon";
import { CONTACT_CHANNELS, SOCIAL_LINKS } from "@/lib/constants";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 md:px-8" ref={ref}>
        <SectionHeading title="Contact" subtitle="Let's connect." />

        <div className="space-y-4">
          {CONTACT_CHANNELS.map((channel, i) => (
            <motion.a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="group block rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-5 transition-all duration-200 hover:border-zinc-300 hover:bg-white hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                {channel.label}
              </p>
              <p className="mt-1.5 text-base text-zinc-600 transition-colors group-hover:text-zinc-900">
                {channel.value}
              </p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex justify-center gap-2"
        >
          {SOCIAL_LINKS.map((link) => (
            <SocialIcon key={link.label} {...link} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
