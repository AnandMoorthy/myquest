"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { questCategories } from "@/data/mockData";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function QuestTypes() {
  return (
    <section id="quests" className="relative scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Quest vibes"
          title="What people are hosting"
          description="A map of plans — pick a vibe, or invent your own."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {questCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={fadeUp}
              whileHover={{ y: -3 }}
              className="min-w-[140px] flex-1 basis-[140px] rounded-[1.35rem] bg-white px-5 py-5 text-center shadow-[0_14px_40px_-24px_rgba(10,110,250,0.45)] ring-1 ring-foreground/6 transition-shadow hover:shadow-[0_18px_44px_-20px_rgba(10,110,250,0.55)] sm:max-w-[200px]"
            >
              <span className="text-3xl" role="img" aria-hidden>
                {category.emoji}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                {category.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {category.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
