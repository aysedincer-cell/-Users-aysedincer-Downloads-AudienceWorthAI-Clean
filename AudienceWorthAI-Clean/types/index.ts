import {
  audienceSizes,
  creatorTypes,
  monetizationGoals,
  platforms,
} from "@/lib/data";

export type CreatorProfile = {
  creatorType: (typeof creatorTypes)[number];
  platform: (typeof platforms)[number];
  audienceSize: (typeof audienceSizes)[number];
  goal: (typeof monetizationGoals)[number];
  links: {
    website: string;
    newsletter: string;
    creatorProfile: string;
    linkedIn: string;
    tikTok: string;
    youtube: string;
    businessLink: string;
  };
};

export type ScoreCard = {
  label: string;
  value: number;
  suffix: string;
  tone: "cyan" | "lime" | "peach";
  signal: string;
};

export type RevenueBand = {
  label: string;
  value: number;
};

export type GeneratedReport = {
  heroScore: number;
  heroLabel: string;
  scores: ScoreCard[];
  comparison: {
    percentile: number;
    headline: string;
    insight: string;
    badges: string[];
  };
  archetype: {
    label: string;
    description: string;
    strengths: string[];
    opportunities: string[];
  };
  recommendations: Array<{
    name: string;
    category: string;
    angle: string;
    fit: number;
    why: string;
    contentStyle: string;
    monetizationExplanation: string;
  }>;
  contentIdeas: {
    tiktok: string[];
    youtube: string[];
    linkedin: string[];
    newsletter: string[];
    ugc: string[];
  };
  ctaStyle: string;
  revenue: RevenueBand[];
  strategy: {
    cadence: string;
    posting: string;
    bestConversion: string;
    roadmap: string[];
  };
  bestContentAngle: string;
  summary: string;
  share: {
    headline: string;
    subheadline: string;
    xText: string;
    linkedInText: string;
  };
};
