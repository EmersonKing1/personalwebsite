"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceCarousel from "@/components/ui/ExperienceCarousel";

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-zinc-50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <SectionHeading title="Experience" subtitle="Where I've worked and what I've built." />
      </div>
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <ExperienceCarousel />
      </div>
    </section>
  );
}
