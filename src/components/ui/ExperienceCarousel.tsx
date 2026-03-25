"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import ExperienceCard from "./ExperienceCard";
import { EXPERIENCES } from "@/lib/constants";

export default function ExperienceCarousel() {
  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    let timeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(checkMobile, 200);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeout);
    };
  }, []);

  // Desktop: continuous smooth scroll using framer-motion
  useAnimationFrame((_time, delta) => {
    if (isMobile || isHovered) return;
    const speed = 0.04;
    scrollRef.current += delta * speed;

    const cardWidth = 400 + 20; // card width + gap
    const totalWidth = EXPERIENCES.length * cardWidth;

    if (scrollRef.current >= totalWidth) {
      scrollRef.current = scrollRef.current % totalWidth;
    }

    if (containerRef.current) {
      containerRef.current.style.transform = `translateX(-${scrollRef.current}px)`;
    }
  });

  // Mobile: auto-advance
  useEffect(() => {
    if (!isMobile) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % EXPERIENCES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isMobile]);

  const tripled = [...EXPERIENCES, ...EXPERIENCES, ...EXPERIENCES];

  if (isMobile) {
    return (
      <div className="w-full">
        <div className="relative overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="w-full flex-shrink-0 px-2">
                <ExperienceCard {...exp} />
              </div>
            ))}
          </motion.div>

          <div className="mt-6 flex justify-center gap-2">
            {EXPERIENCES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "w-6 bg-zinc-900"
                    : "w-1.5 bg-zinc-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={containerRef}
        className="flex gap-5 will-change-transform"
        style={{ width: "fit-content" }}
      >
        {tripled.map((exp, i) => (
          <div
            key={i}
            className="w-[400px] flex-shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <ExperienceCard {...exp} />
          </div>
        ))}
      </div>
    </div>
  );
}
