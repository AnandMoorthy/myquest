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
          {momentImages.map((moment, index) => (
            <motion.figure
              key={moment.src}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className={
                index === 0 || index === 3
                  ? "relative overflow-hidden rounded-[1.75rem] sm:col-span-2 lg:col-span-1"
                  : "relative overflow-hidden rounded-[1.75rem]"
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={moment.src}
                alt={moment.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1f33]/80 to-transparent px-4 pb-4 pt-12">
                <span className="text-xs font-bold uppercase tracking-wider text-sun">
                  {moment.setting}
                </span>
                <p className="font-display text-lg font-bold text-white">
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
