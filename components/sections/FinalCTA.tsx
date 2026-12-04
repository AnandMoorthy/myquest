"use client";

import { motion } from "framer-motion";
import { useModal } from "@/components/providers/ModalProvider";
import { Button } from "@/components/ui/Button";
import { trustBullets } from "@/data/mockData";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function FinalCTA() {
  const { openModal } = useModal();

  return (
    <section className="relative px-6 py-28 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]" />
        <div className="absolute left-[18%] top-[28%] h-40 w-40 rounded-full bg-[#1d4ed8]/15 blur-[70px] animate-float-soft" />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mx-auto max-w-3xl rounded-[2rem] border border-primary/15 bg-gradient-to-br from-white via-white to-[#eaf2ff] px-8 py-14 text-center shadow-[0_30px_80px_-40px_rgba(10,110,250,0.55)] sm:px-12"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Coming soon
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Your next hangout is closer than you think.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
          Join the waitlist for early access. Discover nearby quests or host
          your own the moment MyQuest lands in your city.
        </p>

        <ul className="mx-auto mt-8 flex max-w-lg flex-col gap-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
          {trustBullets.map((text) => (
            <li key={text} className="text-sm font-medium text-foreground/75">
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Button onClick={openModal} className="px-8 py-3.5 text-base">
            Join the waitlist
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
