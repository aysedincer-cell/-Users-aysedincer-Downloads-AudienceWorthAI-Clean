"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Download,
  Linkedin,
  Rocket,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ScoreRing } from "@/components/ui/score-ring";
import { formatCurrency } from "@/lib/utils";
import type { CreatorProfile, GeneratedReport } from "@/types";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

function buildShareCardSvg(report: GeneratedReport) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#07101f" />
        <stop offset="45%" stop-color="#0d1d34" />
        <stop offset="100%" stop-color="#1a1021" />
      </linearGradient>
      <linearGradient id="score" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#78f6ff" />
        <stop offset="50%" stop-color="#ff9b71" />
        <stop offset="100%" stop-color="#d6ff73" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="24" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect width="1600" height="900" rx="48" fill="url(#bg)" />
    <circle cx="290" cy="220" r="170" fill="#78f6ff" fill-opacity="0.14" filter="url(#glow)" />
    <circle cx="1320" cy="170" r="140" fill="#ff9b71" fill-opacity="0.15" filter="url(#glow)" />
    <circle cx="1230" cy="690" r="190" fill="#d6ff73" fill-opacity="0.10" filter="url(#glow)" />
    <rect x="72" y="72" width="1456" height="756" rx="34" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.10)" />
    <text x="120" y="170" fill="#cbd8f8" font-family="Arial, sans-serif" font-size="28" letter-spacing="8">AUDIENCEWORTH AI</text>
    <text x="120" y="270" fill="white" font-family="Arial, sans-serif" font-size="84" font-weight="700">Audience Worth Score</text>
    <text x="120" y="365" fill="url(#score)" font-family="Arial, sans-serif" font-size="236" font-weight="700">${report.heroScore}</text>
    <text x="120" y="425" fill="#f6f9ff" font-family="Arial, sans-serif" font-size="42" font-weight="700">${report.heroLabel}</text>
    <text x="120" y="500" fill="#d7e6ff" font-family="Arial, sans-serif" font-size="34">${report.comparison.headline}</text>
    <text x="120" y="565" fill="#d7e6ff" font-family="Arial, sans-serif" font-size="28">${report.archetype.label}</text>
    <text x="120" y="620" fill="#aab8d8" font-family="Arial, sans-serif" font-size="26">${report.share.subheadline}</text>
    <rect x="1040" y="140" width="360" height="180" rx="30" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
    <text x="1080" y="205" fill="#9eb7d8" font-family="Arial, sans-serif" font-size="24">Monetization Potential</text>
    <text x="1080" y="280" fill="white" font-family="Arial, sans-serif" font-size="76" font-weight="700">${report.scores[1]?.value ?? report.heroScore}/100</text>
    <rect x="1040" y="360" width="360" height="180" rx="30" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
    <text x="1080" y="425" fill="#9eb7d8" font-family="Arial, sans-serif" font-size="24">Recurring Revenue Potential</text>
    <text x="1080" y="500" fill="white" font-family="Arial, sans-serif" font-size="76" font-weight="700">${report.scores[6]?.value ?? report.heroScore}/100</text>
    <rect x="120" y="690" width="640" height="88" rx="24" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
    <text x="154" y="747" fill="#ffffff" font-family="Arial, sans-serif" font-size="34">Your audience may be worth more than you think.</text>
  </svg>`;

  return svg;
}

function ScoreHero({ report }: { report: GeneratedReport }) {
  return (
    <GlassCard className="relative overflow-hidden p-7 md:p-9">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,246,255,0.16),transparent_32%),radial-gradient(circle_at_top_right,rgba(255,155,113,0.16),transparent_28%),radial-gradient(circle_at_bottom,rgba(214,255,115,0.10),transparent_30%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.28em] text-mist/70">
            <Sparkles className="h-3.5 w-3.5 text-cyan" />
            Viral score result
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-mist/58">
              Your Audience Worth Score
            </p>
            <div className="mt-4 flex items-end gap-4">
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65 }}
                className="gradient-text animate-shine bg-[length:200%_auto] font-display text-[7rem] font-semibold leading-none md:text-[10rem]"
              >
                {report.heroScore}
              </motion.span>
              <div className="pb-4">
                <div className="rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-sm text-cyan shadow-neon">
                  {report.heroLabel}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-mist/78">
              {report.comparison.headline}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-mist/66">
              {report.comparison.insight}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {report.comparison.badges.map((badge) => (
              <div
                key={badge}
                className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-[30px] border border-white/10 bg-slate-950/45 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
              Social-share ready
            </p>
            <p className="mt-3 font-display text-2xl text-white">
              Built to be screenshotted, posted, and compared.
            </p>
            <p className="mt-3 text-sm leading-7 text-mist/70">
              Your result is designed to feel like a creator personality test with real business upside.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {report.scores.slice(0, 2).map((score) => (
              <div
                key={score.label}
                className="rounded-[26px] border border-white/10 bg-white/6 p-5"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-mist/56">
                  {score.label}
                </p>
                <p className="mt-3 font-display text-5xl text-white">{score.value}</p>
                <p className="mt-3 text-sm leading-7 text-mist/68">{score.signal}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function ComparisonStrip({ report }: { report: GeneratedReport }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {[
        report.comparison.headline,
        "Your audience has unusually strong SaaS monetization potential.",
        "Your audience profile performs especially well with educational product content.",
      ].map((item) => (
        <GlassCard key={item} className="p-5">
          <p className="text-sm leading-7 text-mist/75">{item}</p>
        </GlassCard>
      ))}
    </div>
  );
}

function RecommendationCard({
  item,
  index,
}: {
  item: GeneratedReport["recommendations"][number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="glass-panel rounded-[28px] p-5"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
            {item.category}
          </p>
          <h4 className="mt-2 font-display text-2xl text-white">{item.name}</h4>
        </div>
        <div className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1.5 text-sm text-cyan">
          {item.fit}% fit
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-mist/72">{item.why}</p>
      <div className="mt-5 grid gap-3 text-sm md:grid-cols-3">
        <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
            Promotion angle
          </p>
          <p className="mt-2 text-white">{item.angle}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
            Best content style
          </p>
          <p className="mt-2 text-white">{item.contentStyle}</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
            Monetization explanation
          </p>
          <p className="mt-2 text-white">{item.monetizationExplanation}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ListBlock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <GlassCard className="p-5">
      <h4 className="font-display text-2xl text-white">{title}</h4>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-7 text-mist/72"
          >
            {item}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

function RevenueChart({ report }: { report: GeneratedReport }) {
  const max = Math.max(...report.revenue.map((item) => item.value));
  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
            Estimated revenue potential
          </p>
          <h3 className="mt-2 font-display text-3xl text-white">
            Recurring revenue window
          </h3>
        </div>
        <TrendingUp className="h-8 w-8 text-lime" />
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-mist/72">
        {report.summary}
      </p>
      <div className="mt-8 space-y-4">
        {report.revenue.map((item, index) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-mist/70">{item.label}</span>
              <span className="font-semibold text-white">{formatCurrency(item.value)}</span>
            </div>
            <div className="h-3 rounded-full bg-white/6">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / max) * 100}%` }}
                transition={{ duration: 0.8, delay: index * 0.12 }}
                className="h-full rounded-full bg-[linear-gradient(90deg,#78f6ff,#ff9b71,#d6ff73)]"
              />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export function ReportDashboard({
  report,
  profile,
  onReset,
}: {
  report: GeneratedReport;
  profile: CreatorProfile;
  onReset: () => void;
}) {
  const openShareWindow = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const downloadScoreCard = async () => {
    const svg = buildShareCardSvg(report);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "audienceworth-ai-score-card.svg";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const copyShareText = async () => {
    const text = `${report.share.headline}. ${report.share.subheadline}`;
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    }
  };

  const nativeShare = async () => {
    const text = `${report.share.headline}. ${report.share.subheadline}`;
    if (navigator.share) {
      await navigator.share({
        title: "AudienceWorth AI",
        text,
      });
      return;
    }
    await copyShareText();
  };

  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(report.share.xText)}`;
  const linkedInShareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(report.share.linkedInText)}`;

  return (
    <div className="space-y-8">
      <ScoreHero report={report} />

      <GlassCard className="p-6">
        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan/75">
              Share this result
            </p>
            <h2 className="mt-3 font-display text-3xl text-white md:text-4xl">
              The score is the product.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-mist/72">
              Viral products need a payoff people feel immediately. This score card is designed to create that ambitious screenshot moment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={downloadScoreCard}>
                <Download className="mr-2 h-4 w-4" />
                Download Score Image
              </Button>
              <Button variant="secondary" onClick={() => openShareWindow(xShareUrl)}>
                <Share2 className="mr-2 h-4 w-4" />
                Share on X
              </Button>
              <Button variant="secondary" onClick={() => openShareWindow(linkedInShareUrl)}>
                <Linkedin className="mr-2 h-4 w-4" />
                Share on LinkedIn
              </Button>
              <Button variant="ghost" onClick={copyShareText}>
                <Copy className="mr-2 h-4 w-4" />
                Copy Share Text
              </Button>
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
              Suggested share copy
            </p>
            <p className="mt-3 font-display text-2xl text-white">{report.share.headline}</p>
            <p className="mt-3 text-sm leading-7 text-mist/72">
              {report.share.subheadline}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={nativeShare}>
                <Share2 className="mr-2 h-4 w-4" />
                Quick Share
              </Button>
              <Button variant="ghost" onClick={onReset}>
                Run Another Analysis
              </Button>
            </div>
          </div>
        </div>
      </GlassCard>

      <ComparisonStrip report={report} />

      <div className="grid gap-5 xl:grid-cols-4">
        {report.scores.map((score, index) => (
          <motion.div
            key={score.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
          >
            <ScoreRing value={score.value} label={score.label} tone={score.tone} />
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                Creator archetype
              </p>
              <h3 className="mt-2 font-display text-3xl text-white">
                {report.archetype.label}
              </h3>
            </div>
            <Sparkles className="h-8 w-8 text-peach" />
          </div>
          <p className="mt-4 text-sm leading-7 text-mist/72">
            {report.archetype.description}
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Strengths
              </p>
              <div className="mt-3 space-y-3">
                {report.archetype.strengths.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/6 bg-slate-950/35 p-3 text-sm text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Monetization opportunities
              </p>
              <div className="mt-3 space-y-3">
                {report.archetype.opportunities.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/6 bg-slate-950/35 p-3 text-sm text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
                AI strategy
              </p>
              <h3 className="mt-2 font-display text-3xl text-white">
                Conversion roadmap
              </h3>
            </div>
            <Rocket className="h-8 w-8 text-cyan" />
          </div>
          <div className="mt-5 space-y-4 text-sm text-mist/72">
            <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Best CTA style
              </p>
              <p className="mt-2 text-white">{report.ctaStyle}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Best content angle
              </p>
              <p className="mt-2 text-white">{report.bestContentAngle}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Content cadence
              </p>
              <p className="mt-2 text-white">{report.strategy.cadence}</p>
            </div>
            <div className="space-y-3 rounded-2xl border border-white/8 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-mist/55">
                Monetization roadmap
              </p>
              {report.strategy.roadmap.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-white/6 bg-slate-950/35 p-3"
                >
                  <ArrowUpRight className="mt-1 h-4 w-4 text-cyan" />
                  <p className="text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
              Recommended monetization stack
            </p>
            <h3 className="mt-2 font-display text-4xl text-white">
              Best-fit SaaS revenue opportunities
            </h3>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-mist/70">
            Personalized for {profile.creatorType} on {profile.platform}
          </div>
        </div>
        <div className="grid gap-5">
          {report.recommendations.map((item, index) => (
            <RecommendationCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
        <RevenueChart report={report} />
        <GlassCard className="p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
            Posting strategy
          </p>
          <p className="mt-3 font-display text-3xl text-white">
            Publish the transformation, not the tool.
          </p>
          <p className="mt-4 text-sm leading-7 text-mist/72">
            {report.strategy.posting}
          </p>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ListBlock title="TikTok hooks" items={report.contentIdeas.tiktok} />
        <ListBlock title="YouTube ideas" items={report.contentIdeas.youtube} />
        <ListBlock title="LinkedIn post ideas" items={report.contentIdeas.linkedin} />
        <ListBlock title="Newsletter concepts" items={report.contentIdeas.newsletter} />
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-mist/58">
              UGC campaign ideas
            </p>
            <h3 className="mt-2 font-display text-3xl text-white">
              Product-led creator concepts
            </h3>
          </div>
          <div className="rounded-full border border-peach/25 bg-peach/10 px-3 py-1.5 text-sm text-peach">
            High screenshot energy
          </div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {report.contentIdeas.ugc.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/8 bg-white/5 p-4 text-sm leading-7 text-mist/72"
            >
              {item}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
