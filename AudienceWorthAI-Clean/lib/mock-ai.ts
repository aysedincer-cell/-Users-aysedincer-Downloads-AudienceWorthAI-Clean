import { affiliateCatalog } from "@/lib/data";
import type {
  CreatorProfile,
  GeneratedReport,
  RevenueBand,
  ScoreCard,
} from "@/types";

const archetypeMap: Record<
  string,
  {
    label: string;
    description: string;
    strengths: string[];
    opportunities: string[];
  }
> = {
  "AI Creator": {
    label: "AI Educator",
    description:
      "You turn fast-moving tools into understandable wins, which gives you unusually strong authority for software recommendations that feel useful instead of promotional.",
    strengths: [
      "High trust when simplifying complex tools",
      "Strong fit for tutorial and stack content",
      "Naturally aligned with SaaS education",
    ],
    opportunities: [
      "Recurring revenue walkthrough series",
      "AI stack comparison content",
      "Lead magnet built around workflow systems",
    ],
  },
  "UGC Creator": {
    label: "UGC Product Specialist",
    description:
      "Your audience responds to products in motion. You monetize best when software is framed through transformation, usability, and clear before-and-after value.",
    strengths: [
      "Strong visual product storytelling",
      "High compatibility with demo content",
      "Brand partnership upside beyond one-off campaigns",
    ],
    opportunities: [
      "Feature-led comparison videos",
      "Client onboarding stack showcases",
      "UGC campaign packages for SaaS brands",
    ],
  },
  "Productivity Creator": {
    label: "Productivity Mentor",
    description:
      "You help people reclaim time and mental bandwidth, which makes recurring software recommendations especially believable and conversion-friendly.",
    strengths: [
      "Excellent fit for workflow transformation hooks",
      "High educational CTA performance",
      "Good long-tail conversion via search and saved posts",
    ],
    opportunities: [
      "Weekly workflow stack posts",
      "Template-plus-tool bundles",
      "Recurring automation series",
    ],
  },
  "No-Code Creator": {
    label: "Automation Creator",
    description:
      "You sit at the intersection of systems and execution. Audiences expect you to recommend tools that remove friction, which makes monetization feel native to the content.",
    strengths: [
      "Very strong SaaS trust positioning",
      "High compatibility with monetization walkthroughs",
      "Excellent fit for implementation content",
    ],
    opportunities: [
      "Automation teardown content",
      "Build-in-public tool stack videos",
      "No-code monetization playbooks",
    ],
  },
  "Agency Owner": {
    label: "Digital Systems Creator",
    description:
      "You monetize best when you connect tools to client outcomes. Software becomes more compelling when framed as leverage, speed, retention, or delivery quality.",
    strengths: [
      "Strong B2B conversion credibility",
      "High-value audience intent",
      "Natural fit for operational stack content",
    ],
    opportunities: [
      "Agency systems breakdowns",
      "Client onboarding stack walkthroughs",
      "Recurring revenue content around ops efficiency",
    ],
  },
  "Marketing Creator": {
    label: "SaaS Explainer",
    description:
      "You are well positioned to compare tools, explain why they matter, and tie them to measurable business outcomes that audiences remember.",
    strengths: [
      "Strong top-of-funnel content range",
      "Good fit for comparison and review formats",
      "High trust in educational brand recommendations",
    ],
    opportunities: [
      "Tool ranking content",
      "Monetization breakdown threads",
      "Founder-style case study posts",
    ],
  },
  "Business Creator": {
    label: "Revenue Systems Operator",
    description:
      "Your edge is commercial clarity. Audiences trust you when you show how software stacks compound efficiency, growth, and recurring income.",
    strengths: [
      "High business outcome credibility",
      "Strong fit for recurring revenue narratives",
      "Excellent match for LinkedIn and newsletter conversion",
    ],
    opportunities: [
      "Operating system content series",
      "Recurring revenue framework posts",
      "Funnel and onboarding content kits",
    ],
  },
  Educator: {
    label: "Creator Coach",
    description:
      "You already guide transformation, so tools can become part of the learning journey. That makes monetization content feel like a recommendation, not a pitch.",
    strengths: [
      "Strong educational trust",
      "High compatibility with explainer formats",
      "Good retention across structured content series",
    ],
    opportunities: [
      "Teaching stack recommendation posts",
      "Newsletter tool guides",
      "Curriculum-plus-software monetization bundles",
    ],
  },
  "Automation Creator": {
    label: "Workflow Influencer",
    description:
      "You make systems feel accessible. That creates a premium monetization position for tools that save time, automate ops, or improve conversion paths.",
    strengths: [
      "Exceptional SaaS monetization positioning",
      "High audience intent around implementation",
      "Strong cross-platform content adaptability",
    ],
    opportunities: [
      "Workflow optimization content loops",
      "Tool stack challenge series",
      "Automation-based lead magnets",
    ],
  },
};

const audienceWeight: Record<CreatorProfile["audienceSize"], number> = {
  "0-1k": 10,
  "1k-10k": 18,
  "10k-50k": 30,
  "50k-100k": 42,
  "100k+": 54,
};

const platformWeight: Record<CreatorProfile["platform"], number> = {
  TikTok: 17,
  YouTube: 24,
  LinkedIn: 22,
  Instagram: 16,
  Newsletter: 26,
  Blog: 20,
  Podcast: 18,
};

const goalBoost: Record<CreatorProfile["goal"], number> = {
  "Recurring income": 20,
  Sponsorships: 10,
  "Affiliate revenue": 22,
  "UGC deals": 11,
  "Agency leads": 13,
  "Passive income": 18,
};

const contentAngles = {
  TikTok: "fast demo + before/after workflow",
  YouTube: "deep tutorial + tool comparison",
  LinkedIn: "operator insight + business outcome",
  Instagram: "visual carousel + mini case study",
  Newsletter: "tactical tool stack breakdown",
  Blog: "searchable how-to + product stack guide",
  Podcast: "story-led recommendation + systems narrative",
} as const;

const ctaStyles = {
  TikTok: "Tutorial CTA",
  YouTube: "Workflow transformation CTA",
  LinkedIn: "Founder-style CTA",
  Instagram: "Swipe-worthy educational CTA",
  Newsletter: "Operator note CTA",
  Blog: "Step-by-step educational CTA",
  Podcast: "Story-led recommendation CTA",
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function filledLinkCount(profile: CreatorProfile) {
  return Object.values(profile.links).filter(Boolean).length;
}

function extractDomains(profile: CreatorProfile) {
  return Object.values(profile.links)
    .filter(Boolean)
    .map((link) => {
      try {
        return new URL(link).hostname.replace("www.", "");
      } catch {
        return link.replace(/^https?:\/\//, "").split("/")[0];
      }
    })
    .filter(Boolean);
}

function getHeroScore(profile: CreatorProfile) {
  const linkDepth = filledLinkCount(profile) * 2.8;
  const base =
    26 +
    audienceWeight[profile.audienceSize] +
    platformWeight[profile.platform] +
    goalBoost[profile.goal] +
    linkDepth;

  return clamp(Math.round(base), 62, 96);
}

function getHeroLabel(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 82) return "High Potential";
  if (score >= 74) return "Strong Fit";
  return "Emerging";
}

function getScores(profile: CreatorProfile, heroScore: number): ScoreCard[] {
  const linkBonus = filledLinkCount(profile);

  return [
    {
      label: "Audience Worth Score",
      value: heroScore,
      suffix: "/100",
      tone: "cyan",
      signal: "Your audience shows strong business potential.",
    },
    {
      label: "Monetization Potential",
      value: clamp(heroScore + 1, 60, 96),
      suffix: "/100",
      tone: "lime",
      signal: "Educational software content is a natural fit.",
    },
    {
      label: "Sponsorship Readiness",
      value: clamp(heroScore - 8 + linkBonus, 48, 90),
      suffix: "/100",
      tone: "peach",
      signal: "Brand-readiness rises with stronger public positioning.",
    },
    {
      label: "Audience Conversion Potential",
      value: clamp(heroScore - 2 + (profile.platform === "Newsletter" ? 5 : 0), 55, 95),
      suffix: "/100",
      tone: "cyan",
      signal: "Your audience is positioned for trust-led conversion.",
    },
    {
      label: "SaaS Revenue Fit",
      value: clamp(
        heroScore +
          (profile.creatorType === "Automation Creator" ||
          profile.creatorType === "No-Code Creator" ||
          profile.creatorType === "AI Creator"
            ? 4
            : 0),
        58,
        97,
      ),
      suffix: "/100",
      tone: "lime",
      signal: "Software partnerships align naturally with your content style.",
    },
    {
      label: "UGC Brand Partnership Potential",
      value: clamp(
        heroScore - 3 + (profile.creatorType === "UGC Creator" ? 8 : 0),
        50,
        94,
      ),
      suffix: "/100",
      tone: "peach",
      signal: "There is clear upside in product-led content and demos.",
    },
    {
      label: "Recurring Revenue Potential",
      value: clamp(heroScore + 2 + (profile.goal === "Recurring income" ? 4 : 0), 58, 97),
      suffix: "/100",
      tone: "cyan",
      signal: "Compounding software income is a realistic path here.",
    },
  ];
}

function getRevenueBands(profile: CreatorProfile, heroScore: number): RevenueBand[] {
  const multiplier =
    profile.audienceSize === "100k+"
      ? 3.9
      : profile.audienceSize === "50k-100k"
        ? 2.9
        : profile.audienceSize === "10k-50k"
          ? 2.1
          : profile.audienceSize === "1k-10k"
            ? 1.25
            : 0.7;

  const platformBoost =
    profile.platform === "YouTube" || profile.platform === "Newsletter"
      ? 1.35
      : profile.platform === "LinkedIn" || profile.platform === "Blog"
        ? 1.15
        : 1;

  const scoreBoost = heroScore / 75;
  const base = 820 * multiplier * platformBoost * scoreBoost;

  return [
    { label: "Low", value: Math.round(base) },
    { label: "Medium", value: Math.round(base * 2.5) },
    { label: "High", value: Math.round(base * 5.2) },
  ];
}

function getRecommendations(profile: CreatorProfile) {
  const topNames =
    profile.creatorType === "Automation Creator" || profile.creatorType === "No-Code Creator"
      ? ["Make", "Zapier", "Jotform", "Notion", "Webflow"]
      : profile.creatorType === "UGC Creator"
        ? ["Canva", "Shopify", "Jotform", "Framer", "ConvertKit"]
        : profile.platform === "Newsletter"
          ? ["Beehiiv", "ConvertKit", "Notion", "Jotform", "Canva"]
          : ["Notion", "Jotform", "Zapier", "Canva", "Framer"];

  return topNames.map((name, index) => {
    const tool = affiliateCatalog.find((item) => item.name === name)!;
    const fit = clamp(94 - index * 5 - (profile.goal === "Sponsorships" ? 7 : 0), 74, 96);
    return {
      ...tool,
      fit,
      why:
        name === "Jotform"
          ? "A smart fit when your audience cares about lead capture, onboarding, forms, or workflow automation. It lands best when positioned as an operational upgrade instead of just another tool."
          : `${tool.name} fits because your audience already values ${tool.category.toLowerCase()} and the payoff is easy to demonstrate with creator-first content.`,
      contentStyle:
        profile.platform === "YouTube"
          ? "Deep tutorial + workflow breakdown"
          : profile.platform === "LinkedIn"
            ? "Case study + operator insight post"
            : profile.platform === "Newsletter"
              ? "Recommendation note + stack teardown"
              : "Short-form demo + transformation hook",
      monetizationExplanation: `Best framed as a system upgrade for ${profile.creatorType.toLowerCase()}s who want faster outcomes, cleaner workflows, and more leverage.`,
    };
  });
}

function getContentIdeas(profile: CreatorProfile) {
  const niche = profile.creatorType.replace(" Creator", "");
  return {
    tiktok: [
      `3 SaaS tools I would never stop using as a ${niche.toLowerCase()} creator`,
      `The workflow stack that saved me 10 hours a week`,
      `How creators actually turn attention into recurring revenue`,
    ],
    youtube: [
      `My full audience revenue stack for ${new Date().getFullYear()}`,
      `How ${profile.creatorType}s can unlock recurring revenue with SaaS tools`,
      `I tested the software stack behind high-converting creator funnels`,
    ],
    linkedin: [
      `Most creators are under-monetized because their recommendations are disconnected from audience pain.`,
      `The best monetization content does not feel like monetization content. It feels like operational clarity.`,
      `A smarter monetization strategy for ${profile.platform} creators is to teach a transformation and let the tools support it.`,
    ],
    newsletter: [
      `The creator software stack worth recommending this quarter`,
      `How to turn audience trust into recurring SaaS revenue`,
      `The 5 best software revenue opportunities for creators building educational content`,
    ],
    ugc: [
      `Problem-solution walkthrough featuring one product and one clear outcome`,
      `Comparison spot: manual creator workflow versus automated version`,
      `Founder-style product showcase with social-proof overlays`,
    ],
  };
}

export function generateReport(profile: CreatorProfile): GeneratedReport {
  const heroScore = getHeroScore(profile);
  const heroLabel = getHeroLabel(heroScore);
  const percentile = clamp(heroScore - 6, 61, 92);
  const scores = getScores(profile, heroScore);
  const recommendations = getRecommendations(profile);
  const revenue = getRevenueBands(profile, heroScore);
  const domains = extractDomains(profile);

  return {
    heroScore,
    heroLabel,
    scores,
    comparison: {
      percentile,
      headline: `Your audience monetization potential is higher than ${percentile}% of creators in your niche.`,
      insight:
        profile.platform === "Newsletter"
          ? "Compared to similar creators, your recurring revenue potential is very high because newsletter audiences respond well to trusted software recommendations."
          : profile.creatorType === "Automation Creator" ||
              profile.creatorType === "No-Code Creator"
            ? "Your audience has unusually strong SaaS monetization potential because your content already teaches systems, implementation, and leverage."
            : "Your audience profile performs especially well with workflow and productivity tools, especially when the payoff is explained through transformation.",
      badges: [heroLabel, "Strong Fit", domains.length > 1 ? "Multi-signal profile" : "Signal-rich"],
    },
    archetype: archetypeMap[profile.creatorType],
    recommendations,
    contentIdeas: getContentIdeas(profile),
    ctaStyle: ctaStyles[profile.platform],
    revenue,
    strategy: {
      cadence:
        profile.platform === "YouTube"
          ? "2 deep videos + 4 shorts weekly"
          : profile.platform === "Newsletter"
            ? "3 value emails + 1 monetization edition weekly"
            : "4 educational posts + 2 conversion-focused posts weekly",
      posting:
        "Lead with a painful manual process, reveal the improved workflow, then place the software naturally inside the transformation.",
      bestConversion: `${contentAngles[profile.platform]} content paired with an ${ctaStyles[profile.platform].toLowerCase()}.`,
      roadmap: [
        "Publish one audience-pain post that sets up the workflow gap",
        "Release one tutorial that shows the new system in action",
        "Bundle your recommendations into a recurring series or lead magnet",
        "Repeat with the top two tool categories that match your audience intent",
      ],
    },
    bestContentAngle: contentAngles[profile.platform],
    summary:
      `Your strongest monetization path is creator-first educational content that makes software feel like the obvious next step, not a forced promotion.`,
    share: {
      headline: `My Audience Worth Score is ${heroScore} 🚀`,
      subheadline: `My audience monetization potential is higher than ${percentile}% of creators in my niche.`,
      xText: `My Audience Worth Score is ${heroScore} 🚀 My audience monetization potential is higher than ${percentile}% of creators in my niche.`,
      linkedInText: `I ran my profile through AudienceWorth AI and scored ${heroScore}/100. The strongest insight: my audience has stronger business potential than I thought, especially for recurring SaaS revenue content.`,
    },
  };
}
