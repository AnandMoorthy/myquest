"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dualPaths } from "@/data/mockData";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function DualPaths() {
  return (
    <section id="paths" className="relative scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Two ways in"
          title="Discover nearby. Host your own."
          description="MyQuest is equally built for joining what’s already happening and starting the plan yourself."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-8 md:grid-cols-2"
        >
          {dualPaths.map((path) => {
            const Icon = path.icon;
            const isHost = path.accent === "coral";
            return (
              <motion.div
                key={path.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={cn(
                  "relative overflow-hidden rounded-[2rem] border p-8 transition-shadow sm:p-10",
                  isHost
                    ? "border-coral/20 bg-gradient-to-br from-white via-white to-[#ffe8e4] shadow-xl shadow-coral/10"
                    : "border-primary/20 bg-gradient-to-br from-white via-white to-[#e6f6ff] shadow-xl shadow-primary/10"
                )}
              >
                <div
                  className={cn(
                    "mb-6 flex h-14 w-14 items-center justify-center rounded-2xl",
                    isHost ? "bg-coral/15 text-coral" : "bg-primary/15 text-primary"
                  )}
                >
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {path.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {path.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {path.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm font-semibold text-foreground/80"
                    >
                      <span
                        className={cn(
                          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                          isHost ? "bg-coral" : "bg-primary",
                          "animate-pulse-dot"
                        )}
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
