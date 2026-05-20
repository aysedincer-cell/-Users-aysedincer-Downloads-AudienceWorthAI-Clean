"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { CreatorProfile } from "@/types";

const progressMessages = [
  "Analyzing audience monetization potential...",
  "Calculating sponsorship readiness...",
  "Detecting recurring revenue opportunities...",
  "Analyzing creator positioning...",
  "Matching SaaS monetization opportunities...",
  "Generating creator growth profile...",
];

const rotatingInsights = [
  "Educational creators with clear workflow framing usually outperform generic product promotions.",
  "Recurring revenue potential rises when audience trust is paired with practical software recommendations.",
  "Strong audience-worth profiles tend to show a clear transformation angle, not just tool enthusiasm.",
  "Signal-rich profiles are easier to position for SaaS partnerships, UGC campaigns, and repeatable CTA systems.",
];

function getSignals(profile: CreatorProfile) {
  return Object.entries(profile.links)
    .filter(([, value]) => value)
    .map(([key, value]) => {
      const cleanedLabel = key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
      try {
        const domain = new URL(value).hostname.replace("www.", "");
        return `${cleanedLabel}: ${domain}`;
      } catch {
        return `${cleanedLabel}: signal detected`;
      }
    });
}

export function LoadingExperience({ profile }: { profile: CreatorProfile }) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const activeMessage = progressMessages[step];
  const signals = getSignals(profile).slice(0, 4);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStep((current) => (current + 1) % progressMessages.length);
    }, 1200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setTyped("");
    let index = 0;
    const timeout = window.setInterval(() => {
      index += 1;
      setTyped(activeMessage.slice(0, index));
      if (index >= activeMessage.length) {
        window.clearInterval(timeout);
      }
    }, 30);
    return () => window.clearInterval(timeout);
  }, [activeMessage]);

  const progress = ((step + 1) / progressMessages.length) * 100;

  return (
    <div className="glass-panel relative overflow-hidden rounded-[34px] p-7 md:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,246,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,155,113,0.18),transparent_28%),radial-gradient(circle_at_center,rgba(214,255,115,0.08),transparent_30%)]" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20 bg-cyan/5 blur-2xl" />
      <div className="relative space-y-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-mist/60">
              AudienceWorth AI engine
            </p>
            <h3 className="mt-2 font-display text-3xl text-white md:text-4xl">
              Generating your Audience Worth Score
            </h3>
          </div>
          <div className="rounded-full border border-cyan/25 bg-cyan/10 px-4 py-2 text-sm text-cyan shadow-neon">
            Live analysis
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/45 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-mist/70">Real-time analysis</p>
              <p className="text-sm font-semibold text-white">{Math.round(progress)}%</p>
            </div>
            <p className="mt-5 min-h-[2.5rem] font-display text-2xl text-white md:text-3xl">
              {typed}
              <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-cyan align-middle" />
            </p>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,#78f6ff,#ff9b71,#d6ff73)] shadow-neon"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <div className="mt-6 grid gap-3">
              {progressMessages.map((message, index) => (
                <motion.div
                  key={message}
                  initial={{ opacity: 0.45, x: 0 }}
                  animate={{
                    opacity: index <= step ? 1 : 0.45,
                    x: index === step ? 6 : 0,
                  }}
                  className={`rounded-2xl border px-4 py-3 text-sm transition ${
                    index <= step
                      ? "border-cyan/28 bg-cyan/10 text-white"
                      : "border-white/8 bg-white/5 text-mist/55"
                  }`}
                >
                  {message}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                Signal inputs detected
              </p>
              <div className="mt-4 grid gap-3">
                {signals.length > 0 ? (
                  signals.map((signal) => (
                    <div
                      key={signal}
                      className="rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-3 text-sm text-mist/76"
                    >
                      {signal}
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl border border-white/8 bg-slate-950/40 px-4 py-3 text-sm text-mist/60">
                    No direct URLs supplied. Generating score from creator profile inputs.
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                AI insight stream
              </p>
              <div className="mt-4 space-y-3">
                {rotatingInsights.map((insight, index) => (
                  <AnimatePresence mode="wait" key={insight}>
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{
                        opacity: step % rotatingInsights.length === index ? 1 : 0.38,
                        y: 0,
                        scale: step % rotatingInsights.length === index ? 1 : 0.985,
                      }}
                      transition={{ duration: 0.45 }}
                      className="rounded-2xl border border-white/8 bg-slate-950/40 p-4 text-sm leading-7 text-mist/74"
                    >
                      {insight}
                    </motion.div>
                  </AnimatePresence>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
