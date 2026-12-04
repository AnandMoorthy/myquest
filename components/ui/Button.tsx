"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost" | "onDark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  children,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-[#0858c7] hover:shadow-primary/35",
    outline:
      "border border-foreground/12 bg-white text-foreground hover:border-primary/30 hover:bg-primary/5",
    ghost: "text-foreground/80 hover:text-foreground hover:bg-foreground/5",
    onDark:
      "bg-white text-primary shadow-lg shadow-black/10 hover:bg-white/95",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
