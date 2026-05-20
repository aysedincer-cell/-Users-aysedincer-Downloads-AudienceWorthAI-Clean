import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="px-6 pb-24 pt-10 md:px-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(120,246,255,0.14),rgba(255,155,113,0.14),rgba(214,255,115,0.08))] p-[1px]">
        <div className="rounded-[35px] bg-slate-950/82 px-6 py-12 text-center md:px-12">
          <p className="text-xs uppercase tracking-[0.28em] text-mist/60">
            Built for Product Hunt energy
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Discover the business potential your audience is already signaling.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-mist/72">
            Stop guessing where the money is. Start with an AI-generated audience intelligence report that shows your strongest monetization path.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/generator">Analyze My Audience</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
