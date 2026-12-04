"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqItems } from "@/data/mockData";
import { withBasePath } from "@/lib/basePath";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

function FaqAccordionItem({
  question,
  answer,
  href,
  hrefLabel,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  href?: string;
  hrefLabel?: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-foreground/8 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-medium text-foreground">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted transition-transform duration-200",
            isOpen && "rotate-180 text-primary"
          )}
          aria-hidden
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-muted">
              {answer}
              {href && hrefLabel ? (
                <>
                  {" "}
                  <a
                    href={withBasePath(href)}
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    {hrefLabel}
                  </a>
                  .
                </>
              ) : null}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section id="faq" className="relative scroll-mt-24 px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          label="FAQ"
          title="Questions? We’ve got answers."
          description="Everything you need to know before joining early access."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-[1.5rem] bg-white px-6 shadow-[0_20px_50px_-28px_rgba(10,110,250,0.35)] ring-1 ring-foreground/6"
        >
          {faqItems.map((item) => (
            <FaqAccordionItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              href={item.href}
              hrefLabel={item.hrefLabel}
              isOpen={openId === item.id}
              onToggle={() =>
                setOpenId((current) => (current === item.id ? null : item.id))
              }
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
