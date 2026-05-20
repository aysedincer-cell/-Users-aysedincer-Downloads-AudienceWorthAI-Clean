"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

const reportAreas = [
  {
    title: "Creator Archetype",
    value: "Workflow Creator",
    note: "Best when content explains transformation, not just features.",
  },
  {
    title: "Best CTA",
    value: "Tutorial CTA",
    note: "Lead with value, then invite the audience into the tool stack.",
  },
  {
    title: "Revenue Window",
    value: "$1.8k to $8.4k",
    note: "Estimated monthly upside across recurring SaaS revenue content.",
  },
];

export function PreviewSection() {
  return (
    <section id="preview" className="px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <SectionHeading
          eyebrow="Preview"
          title="What the AudienceWorth AI report actually feels like."
          description="A blend of scorecard, audience strategist, and creator growth operator. The output is designed to feel polished enough to screenshot and practical enough to use the same day."
        />
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard className="overflow-hidden p-6">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-mist/60">
                    Example report
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-white">
                    Audience Worth Score: 82/100
                  </h3>
                </div>
                <div className="rounded-full border border-lime/25 bg-lime/10 px-3 py-2 text-sm text-lime">
                  High potential
                </div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {reportAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-white/10 bg-slate-950/45 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                      {area.title}
                    </p>
                    <p className="mt-3 font-display text-xl text-white">
                      {area.value}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-mist/68">{area.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
          <div className="space-y-4">
            {[
              "Recommended SaaS monetization opportunities with natural-fit reasoning",
              "Generated hooks across TikTok, YouTube, LinkedIn, newsletter, and UGC",
              "Estimated revenue upside and posting cadence strategy",
              "Shareable scorecard plus downloadable social card output",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <GlassCard className="p-5">
                  <p className="text-sm leading-7 text-mist/76">{item}</p>
                </GlassCard>
              </motion.div>
            ))}
            <div className="pt-4">
              <Button href="/generator">Analyze My Audience</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
