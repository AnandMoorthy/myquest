"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { howItWorksSteps } from "@/data/mockData";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function HowItWorks() {
  return (
    <section
      id="howitworks"
      className="relative scroll-mt-24 px-6 py-24 lg:px-8"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="How it works"
          title="Three clear steps"
          description="From map to meetup — simple enough for a lunch break."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          <div
            className="pointer-events-none absolute left-0 right-0 top-10 z-0 hidden md:block"
            aria-hidden
          >
            <div className="mx-auto h-px max-w-2xl bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10" />
          </div>

          <div className="relative z-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {howItWorksSteps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-white shadow-[0_16px_40px_-20px_rgba(10,110,250,0.55)] ring-1 ring-foreground/6">
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {step.step}
                    </span>
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
