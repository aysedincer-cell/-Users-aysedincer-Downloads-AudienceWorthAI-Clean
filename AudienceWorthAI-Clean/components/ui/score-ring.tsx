"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

const circumference = 2 * Math.PI * 54;

export function ScoreRing({
  value,
  label,
  tone,
}: {
  value: number;
  label: string;
  tone: "cyan" | "lime" | "peach";
}) {
  const progress = useMotionValue(0);
  const animatedValue = useTransform(progress, (latest) => Math.round(latest));
  const colors = {
    cyan: "#78f6ff",
    lime: "#d6ff73",
    peach: "#ff9b71",
  };
  const dashOffset = useTransform(
    progress,
    (latest) => circumference - (latest / 100) * circumference,
  );

  useEffect(() => {
    const controls = animate(progress, value, {
      duration: 1.4,
      delay: 0.15,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [progress, value]);

  return (
    <div className="glass-panel rounded-[26px] p-5">
      <div className="mb-4 flex items-start justify-between">
        <p className="text-sm text-mist/70">{label}</p>
        <span
          className="rounded-full px-2 py-1 text-[10px] uppercase tracking-[0.24em]"
          style={{ color: colors[tone], background: `${colors[tone]}1c` }}
        >
          Live AI
        </span>
      </div>
      <div className="flex items-center gap-5">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
            <circle
              cx="70"
              cy="70"
              r="54"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="14"
              fill="none"
            />
            <motion.circle
              cx="70"
              cy="70"
              r="54"
              stroke={colors[tone]}
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: dashOffset,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span className="font-display text-3xl font-semibold text-white">
              {animatedValue}
            </motion.span>
            <span className="text-xs uppercase tracking-[0.24em] text-mist/60">
              score
            </span>
          </div>
        </div>
        <p className="max-w-[12rem] text-sm leading-7 text-mist/72">
          Strong signal for creator revenue potential through educational software content.
        </p>
      </div>
    </div>
  );
}
