"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { momentImages } from "@/data/images";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function Moments() {
  return (
    <section id="moments" className="relative scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Real moments"
          title="Indoor hangs. Outdoor energy."
          description="Quests are everyday plans with real people — board games one night, a coffee walk the next."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[260px]"
        >
          {momentImages.map((moment) => (
            <motion.figure
              key={moment.src}
              variants={fadeUp}
              whileHover={{ scale: 1.015 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative overflow-hidden rounded-[1.5rem]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={moment.src}
                alt={moment.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041433]/80 to-transparent px-4 pb-4 pt-14">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  {moment.setting}
                </span>
                <p className="font-display text-lg font-semibold text-white">
                  {moment.label}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
