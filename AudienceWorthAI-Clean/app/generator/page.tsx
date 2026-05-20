"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { LoadingExperience } from "@/components/generator/loading-experience";
import { ProfileForm } from "@/components/generator/profile-form";
import { ReportDashboard } from "@/components/generator/report-dashboard";
import { generateReport } from "@/lib/mock-ai";
import type { CreatorProfile, GeneratedReport } from "@/types";

const defaultProfile: CreatorProfile = {
  creatorType: "AI Creator",
  platform: "YouTube",
  audienceSize: "10k-50k",
  goal: "Recurring income",
  links: {
    website: "",
    newsletter: "",
    creatorProfile: "",
    linkedIn: "",
    tikTok: "",
    youtube: "",
    businessLink: "",
  },
};

export default function GeneratorPage() {
  const [profile, setProfile] = useState<CreatorProfile>(defaultProfile);
  const [stage, setStage] = useState<"form" | "loading" | "report">("form");
  const [report, setReport] = useState<GeneratedReport | null>(null);

  useEffect(() => {
    if (stage !== "loading") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setReport(generateReport(profile));
      setStage("report");
    }, 4800);

    return () => window.clearTimeout(timeout);
  }, [profile, stage]);

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-8 md:px-10">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />
      <div className="absolute left-[8%] top-20 h-48 w-48 rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute bottom-10 right-[8%] h-56 w-56 rounded-full bg-peach/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-mist/68 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to landing page
        </Link>

        <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan/72">
              AudienceWorth AI
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
              Your audience may be worth more than you think.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-mist/72">
              AI analyzes your audience, monetization potential, sponsorship
              readiness, and recurring revenue opportunities through a highly
              visual, shareable intelligence report.
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-mist/70">
            Dark mode. Animated. Launch-ready.
          </div>
        </div>

        <div className="mt-10">
          {stage === "form" && (
            <ProfileForm
              profile={profile}
              setProfile={setProfile}
              onSubmit={() => setStage("loading")}
            />
          )}
          {stage === "loading" && <LoadingExperience profile={profile} />}
          {stage === "report" && report && (
            <ReportDashboard
              report={report}
              profile={profile}
              onReset={() => {
                setStage("form");
                setReport(null);
              }}
            />
          )}
        </div>
      </div>
    </main>
  );
}
