"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingStats = [
  { label: "Audience analysis time", value: "90 sec" },
  { label: "Revenue signals mapped", value: "10" },
  { label: "AI creator archetypes", value: "24" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-10 md:px-10 md:pt-14">
      <div className="absolute inset-0 bg-mesh-grid bg-mesh-grid opacity-20" />
      <div className="absolute left-1/2 top-0 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-mist/75"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan" />
            AI audience intelligence for creators
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl"
          >
            Your audience may be worth more than you think.
            <span className="gradient-text block pt-3">
              See the business potential behind your content.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-7 max-w-2xl text-base leading-8 text-mist/72 md:text-lg"
          >
            AI analyzes your audience, monetization potential, sponsorship
            readiness, and recurring revenue opportunities so you can see where
            your creator business has real upside.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/generator">Analyze My Audience</Button>
            <Button href="#preview" variant="secondary">
              See Example Report
            </Button>
          </motion.div>
          <div className="mt-10 flex flex-wrap gap-5 text-sm text-mist/65">
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-lime" />
              Discover audience revenue intelligence
            </span>
            <span className="inline-flex items-center gap-2">
              <WandSparkles className="h-4 w-4 text-peach" />
              Generate viral content angles
            </span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative"
        >
          <div className="glass-panel relative overflow-hidden rounded-[32px] p-6 shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,246,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,155,113,0.14),transparent_28%)]" />
            <div className="relative">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-mist/65">
                    Live AI report preview
                  </p>
                  <p className="mt-2 font-display text-xl text-white">
                    Audience revenue snapshot
                  </p>
                </div>
                <div className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-sm text-cyan">
                  Score: 82
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {floatingStats.map((item, index) => (
                  <motion.div
                    key={item.label}
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.45,
                    }}
                    className="rounded-2xl border border-white/10 bg-white/6 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                      {item.label}
                    </p>
                    <p className="mt-3 font-display text-3xl text-white">
                      {item.value}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 rounded-[24px] border border-white/10 bg-slate-950/45 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-mist/68">Best-fit revenue stack</p>
                    <p className="mt-1 font-display text-2xl text-white">
                      Jotform, Notion, Zapier
                    </p>
                  </div>
                  <div className="rounded-full bg-lime/12 px-3 py-1 text-sm text-lime">
                    Premium potential
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-mist/70">
                  Strong conversion angle: AI productivity tutorials paired with
                  workflow transformation CTAs.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
