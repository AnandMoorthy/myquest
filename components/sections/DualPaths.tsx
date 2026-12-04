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
          description="MyQuest is built equally for joining what’s already happening and starting the plan yourself."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2"
        >
          {dualPaths.map((path, index) => {
            const Icon = path.icon;
            const isHost = path.id === "host";
            return (
              <motion.div
                key={path.id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className={cn(
                  "relative overflow-hidden rounded-[1.75rem] border border-foreground/8 bg-white p-8 shadow-[0_20px_50px_-28px_rgba(10,110,250,0.35)] sm:p-10",
                  index === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]"
                )}
              >
                <div
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl",
                    isHost ? "bg-[#1d4ed8]/15" : "bg-primary/20"
                  )}
                  aria-hidden
                />
                <div
                  className={cn(
                    "mb-6 flex h-12 w-12 items-center justify-center rounded-2xl",
                    isHost
                      ? "bg-[#1d4ed8]/10 text-[#1d4ed8]"
                      : "bg-primary/10 text-primary"
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground sm:text-[1.75rem]">
                  {path.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {path.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {path.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm font-medium text-foreground/80"
                    >
                      <span
                        className={cn(
                          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                          isHost ? "bg-[#1d4ed8]" : "bg-primary",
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
