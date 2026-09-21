"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] hover:border-[var(--kong-plum-soft)] hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_14px_35px_rgba(53,30,41,0.16)]",

  secondary:
    "border border-[var(--kong-stone-dark)] bg-[var(--kong-stone-light)] text-[var(--kong-plum)] hover:border-[var(--kong-copper)] hover:bg-[var(--kong-porcelain)]",

  outline:
    "border border-[var(--border-medium)] bg-transparent text-[var(--kong-plum)] hover:border-[var(--kong-plum)] hover:bg-[var(--kong-stone-light)]",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-display text-sm font-semibold tracking-[-0.01em] transition-all duration-300 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}