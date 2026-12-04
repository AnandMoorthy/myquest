"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useModal } from "@/components/providers/ModalProvider";
import { getWaitlistErrorMessage, joinWaitlist } from "@/lib/waitlist";
import { Button } from "./Button";

export function ComingSoonModal() {
  const { isOpen, closeModal } = useModal();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeModal]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);
    setIsSubmitting(true);

    const result = await joinWaitlist(email);

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }

    setErrorMessage(getWaitlistErrorMessage(result.error));
  };

  const handleClose = () => {
    closeModal();
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
      setErrorMessage(null);
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-[#0b1f33]/45 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md rounded-3xl border border-foreground/10 bg-white p-8 shadow-2xl shadow-primary/15"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-lg p-1 text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              {submitted ? (
                <div className="text-center">
                  <div
                    className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-2xl"
                    aria-hidden
                  >
                    ✓
                  </div>
                  <h2
                    id="modal-title"
                    className="font-display text-xl font-bold text-foreground"
                  >
                    You&apos;re on the list!
                  </h2>
                  <p className="mt-2 text-muted">
                    We&apos;ll notify you when MyQuest launches.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-primary">
                      Coming soon
                    </p>
                    <h2
                      id="modal-title"
                      className="font-display text-2xl font-bold text-foreground"
                    >
                      Join the waitlist
                    </h2>
                    <p className="mt-2 text-muted">
                      MyQuest is launching soon. Get early access to discover
                      and host nearby quests.
                    </p>
                  </div>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      disabled={isSubmitting}
                      aria-label="Email address"
                      className="w-full rounded-2xl border border-foreground/12 bg-background px-4 py-3 text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-60"
                    />
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    {errorMessage && (
                      <p
                        role="alert"
                        className="rounded-2xl border border-coral/25 bg-coral/10 px-4 py-3 text-sm text-[#b53a2e]"
                      >
                        {errorMessage}
                      </p>
                    )}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Joining..." : "Join Waitlist"}
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
