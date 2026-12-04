"use client";

import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useModal } from "@/components/providers/ModalProvider";
import { Logo } from "@/components/ui/Logo";
import { StoreButton } from "@/components/ui/StoreButton";
import { withBasePath } from "@/lib/basePath";
import {
  getEmailConfirmationErrorMessage,
  getEmailConfirmationParamsFromWindow,
  hasEmailConfirmationError,
  type EmailConfirmationParams,
} from "@/lib/emailConfirmationParams";
import { fadeUp, staggerContainer } from "@/lib/motion";

type ConfirmationStatus = "pending" | "success" | "error";

export function EmailConfirmation() {
  const { openModal } = useModal();
  const [status, setStatus] = useState<ConfirmationStatus>("pending");
  const [errorParams, setErrorParams] = useState<EmailConfirmationParams>({});

  useEffect(() => {
    const params = getEmailConfirmationParamsFromWindow();

    if (hasEmailConfirmationError(params)) {
      setErrorParams(params);
      setStatus("error");
      document.title = "Confirmation failed | MyQuest";
      return;
    }

    setStatus("success");
    document.title = "Email confirmed | MyQuest";
  }, []);

  const isError = status === "error";
  const isPending = status === "pending";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden
      >
        <div
          className={`h-80 w-80 rounded-full blur-[100px] ${
            isError ? "bg-red-500/15" : "bg-primary/15"
          }`}
        />
        <div className="absolute h-56 w-56 rounded-full bg-[#1d4ed8]/15 blur-[80px]" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-lg"
      >
        <motion.div variants={fadeUp} className="mb-10 flex justify-center">
          <Logo href={withBasePath("/")} priority />
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="rounded-[1.75rem] border border-foreground/10 bg-white/85 p-8 text-center shadow-lg shadow-primary/5 backdrop-blur-sm sm:p-10"
        >
          {isPending ? (
            <div
              className="py-8"
              aria-busy="true"
              aria-label="Loading confirmation status"
            >
              <div className="mx-auto h-16 w-16 animate-pulse rounded-full bg-foreground/10" />
              <div className="mx-auto mt-6 h-8 w-48 animate-pulse rounded-lg bg-foreground/10" />
              <div className="mx-auto mt-4 h-4 w-full max-w-sm animate-pulse rounded bg-foreground/5" />
            </div>
          ) : isError ? (
            <>
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                <AlertCircle className="h-9 w-9 text-red-600" aria-hidden />
              </div>

              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Couldn&apos;t confirm email
              </h1>
              <p className="mt-4 text-muted">
                {getEmailConfirmationErrorMessage(errorParams)}
              </p>
            </>
          ) : (
            <>
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
                <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden />
              </div>

              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Email confirmed
              </h1>
              <p className="mt-4 text-muted">
                Your account is verified. Open the MyQuest app and sign in with
                the email and password you used when signing up.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <StoreButton platform="android" onClick={openModal} />
                <StoreButton platform="ios" onClick={openModal} />
              </div>
            </>
          )}
        </motion.div>

        {!isPending && (
          <motion.p variants={fadeUp} className="mt-8 text-center">
            <a
              href={withBasePath("/")}
              className="text-sm font-semibold text-muted transition-colors hover:text-foreground"
            >
              Back to homepage
            </a>
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
