"use client";

import { Link2, Sparkles } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import {
  audienceSizes,
  creatorTypes,
  monetizationGoals,
  platforms,
} from "@/lib/data";
import type { CreatorProfile } from "@/types";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { OptionPill } from "@/components/ui/option-pill";

const linkFields: Array<{
  key: keyof CreatorProfile["links"];
  label: string;
  placeholder: string;
}> = [
  {
    key: "website",
    label: "Website URL",
    placeholder: "https://your-site.com",
  },
  {
    key: "newsletter",
    label: "Newsletter URL",
    placeholder: "https://newsletter.yoursite.com",
  },
  {
    key: "creatorProfile",
    label: "Creator profile URL",
    placeholder: "https://yourcreatorpage.com",
  },
  {
    key: "linkedIn",
    label: "LinkedIn profile",
    placeholder: "https://linkedin.com/in/yourname",
  },
  {
    key: "tikTok",
    label: "TikTok profile",
    placeholder: "https://tiktok.com/@yourhandle",
  },
  {
    key: "youtube",
    label: "YouTube channel",
    placeholder: "https://youtube.com/@yourchannel",
  },
  {
    key: "businessLink",
    label: "Any other creator or business link",
    placeholder: "https://linktr.ee/you or another relevant URL",
  },
];

export function ProfileForm({
  profile,
  setProfile,
  onSubmit,
}: {
  profile: CreatorProfile;
  setProfile: Dispatch<SetStateAction<CreatorProfile>>;
  onSubmit: () => void;
}) {
  const signalCount = Object.values(profile.links).filter(Boolean).length;

  return (
    <GlassCard className="relative overflow-hidden p-7 md:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,246,255,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,155,113,0.14),transparent_30%)]" />
      <div className="relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-mist/65">
              <Sparkles className="h-3.5 w-3.5 text-cyan" />
              AudienceWorth analysis
            </div>
            <h2 className="mt-4 max-w-3xl font-display text-4xl text-white md:text-5xl">
              Paste your creator links. Let the AI reveal your audience worth.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-mist/72">
              The more public signals you give us, the more personalized your
              Audience Worth Score, comparison insights, and revenue strategy
              will feel.
            </p>
          </div>
          <div className="grid gap-3 rounded-[28px] border border-cyan/20 bg-cyan/10 p-4 text-right lg:min-w-[15rem]">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-cyan/80">
                Signal inputs detected
              </p>
              <p className="mt-1 font-display text-4xl text-white">{signalCount}</p>
            </div>
            <p className="text-sm text-mist/72">
              More links make the AI analysis feel sharper, richer, and more social-share worthy.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-medium text-white">What type of creator are you?</p>
              <div className="flex flex-wrap gap-3">
                {creatorTypes.map((item) => (
                  <OptionPill
                    key={item}
                    label={item}
                    active={profile.creatorType === item}
                    onClick={() => setProfile((current) => ({ ...current, creatorType: item }))}
                  />
                ))}
              </div>
            </div>

            <div className="grid gap-8">
              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Main platform</p>
                <div className="flex flex-wrap gap-3">
                  {platforms.map((item) => (
                    <OptionPill
                      key={item}
                      label={item}
                      active={profile.platform === item}
                      onClick={() => setProfile((current) => ({ ...current, platform: item }))}
                    />
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Audience size</p>
                <div className="flex flex-wrap gap-3">
                  {audienceSizes.map((item) => (
                    <OptionPill
                      key={item}
                      label={item}
                      active={profile.audienceSize === item}
                      onClick={() => setProfile((current) => ({ ...current, audienceSize: item }))}
                    />
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-white">Monetization goal</p>
                <div className="flex flex-wrap gap-3">
                  {monetizationGoals.map((item) => (
                    <OptionPill
                      key={item}
                      label={item}
                      active={profile.goal === item}
                      onClick={() => setProfile((current) => ({ ...current, goal: item }))}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-slate-950/45 p-5 md:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
                <Link2 className="h-5 w-5 text-cyan" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-mist/60">
                  AI signal scanner
                </p>
                <h3 className="mt-1 font-display text-2xl text-white">
                  Add any creator or business links
                </h3>
              </div>
            </div>
            <div className="mt-5 grid gap-4">
              {linkFields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="text-sm font-medium text-white" htmlFor={field.key}>
                    {field.label}
                  </label>
                  <input
                    id={field.key}
                    type="url"
                    value={profile.links[field.key]}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        links: {
                          ...current.links,
                          [field.key]: event.target.value,
                        },
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-[20px] border border-white/10 bg-white/6 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan/40 focus:bg-white/8"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm text-mist/62">
            This is a mock AI analysis engine today, but the architecture is ready for
            real URL enrichment and model-backed scoring later.
          </p>
            <Button onClick={onSubmit}>Analyze My Audience</Button>
        </div>
      </div>
    </GlassCard>
  );
}
