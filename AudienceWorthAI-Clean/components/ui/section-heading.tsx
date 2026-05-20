import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto text-center")}>
      <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-mist/70">
        {eyebrow}
      </span>
      <div className="space-y-3">
        <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-mist/70 md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
