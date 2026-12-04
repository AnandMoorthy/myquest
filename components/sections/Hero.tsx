"use client";

import { motion } from "framer-motion";
import { useModal } from "@/components/providers/ModalProvider";
import { Button } from "@/components/ui/Button";
import { heroImage } from "@/data/images";
import { fadeUp } from "@/lib/motion";

export function Hero() {
  const { openModal } = useModal();

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          className="h-full w-full object-cover object-[center_35%]"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#041433]/85 via-[#0a6efa]/35 to-[#0a6efa]/20"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(10,110,250,0.35),transparent_55%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 sm:pb-20 lg:justify-center lg:px-8 lg:pb-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            My<span className="text-white">Quest</span>
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-xl font-display text-2xl font-medium leading-snug text-white sm:text-3xl md:text-4xl"
          >
            Meet people nearby through real-world hangouts.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-md text-base text-white/85 sm:text-lg"
          >
            Discover a quest around you — or host your own — in minutes.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              onClick={openModal}
              variant="onDark"
              className="px-7 py-3 text-base"
            >
              Join the waitlist
            </Button>
            <a
              href="#howitworks"
              className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              See how it works
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
