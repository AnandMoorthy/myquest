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
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute left-[20%] top-[30%] h-48 w-48 rounded-full bg-sun/30 blur-[80px] animate-float-soft" />
        <div className="absolute bottom-[20%] right-[18%] h-40 w-40 rounded-full bg-accent/25 blur-[70px] animate-float-soft" />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">
          Coming soon
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Your next hangout is closer than you think.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
          Join the waitlist for early access. Discover nearby quests or host
          your own the moment MyQuest lands in your city.
        </p>

        <ul className="mx-auto mt-8 flex max-w-lg flex-col gap-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
          {trustBullets.map((text) => (
            <li
              key={text}
              className="text-sm font-semibold text-foreground/75"
            >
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
