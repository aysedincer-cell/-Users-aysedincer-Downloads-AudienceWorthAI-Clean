import { BarChart3, BrainCircuit, FileOutput, Radar, Share2, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-powered creator analysis",
    description:
      "Simulate a monetization strategist that scores your niche, platform, and conversion upside.",
  },
  {
    icon: Radar,
    title: "Revenue opportunity mapping",
    description:
      "Discover which monetization paths align with your audience, content style, and creator positioning.",
  },
  {
    icon: Sparkles,
    title: "Instant creator strategy assets",
    description:
      "Generate hooks, post ideas, funnel angles, and landing page copy without starting from scratch.",
  },
  {
    icon: BarChart3,
    title: "Revenue opportunity forecasts",
    description:
      "See low, medium, and high monetization scenarios based on realistic creator behavior patterns.",
  },
  {
    icon: Share2,
    title: "Built for sharing",
    description:
      "Create a score people want to post, compare, and talk about online.",
  },
  {
    icon: FileOutput,
    title: "Launchable report format",
    description:
      "A polished dashboard that feels investor-demo ready, not like a spreadsheet with buttons.",
  },
];

export function FeatureGrid() {
  return (
    <section className="px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <SectionHeading
          eyebrow="Why it hits"
          title="A utility product disguised as a growth engine."
          description="AudienceWorth AI feels like a premium creator intelligence product, giving creators a personalized read on audience business potential, revenue upside, and sponsorship readiness."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-panel rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15"
            >
              <feature.icon className="h-10 w-10 text-cyan" />
              <h3 className="mt-6 font-display text-2xl text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-mist/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
