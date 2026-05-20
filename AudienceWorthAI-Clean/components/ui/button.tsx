"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void | Promise<void>;
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit";
};

const styles = {
  primary:
    "bg-white text-slate-950 shadow-neon hover:bg-cyan hover:text-slate-950",
  secondary:
    "bg-white/8 text-white ring-1 ring-white/10 hover:bg-white/14 hover:ring-white/20",
  ghost: "bg-transparent text-mist hover:bg-white/8",
};

export function Button({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  type = "button",
}: ButtonProps) {
  const content = (
    <motion.span whileTap={{ scale: 0.98 }} className="inline-flex">
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300",
          styles[variant],
          className,
        )}
      >
        {children}
      </span>
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button onClick={onClick} type={type}>
      {content}
    </button>
  );
}
