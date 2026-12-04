"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, viewportOnce } from "@/lib/motion";

const CONTACT_EMAIL = "hello@myquest.live";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          label="Contact"
          title="Get in touch"
          description="Questions, feedback, or just saying hi? We read every email."
        />

        <motion.a
          href={`mailto:${CONTACT_EMAIL}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto flex max-w-md items-center justify-center gap-3 rounded-[1.5rem] bg-white px-6 py-5 text-foreground shadow-[0_18px_44px_-24px_rgba(10,110,250,0.45)] ring-1 ring-foreground/6 transition-shadow hover:shadow-[0_22px_50px_-20px_rgba(10,110,250,0.55)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Mail className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-lg font-semibold">{CONTACT_EMAIL}</span>
        </motion.a>
      </div>
    </section>
  );
}
