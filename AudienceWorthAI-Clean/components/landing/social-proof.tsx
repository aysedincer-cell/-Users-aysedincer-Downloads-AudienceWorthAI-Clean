import { socialProof } from "@/lib/data";

export function SocialProof() {
  return (
    <section className="px-6 py-6 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-4 rounded-[30px] border border-white/8 bg-white/[0.03] p-5 md:grid-cols-4">
        {socialProof.map((item) => (
          <div key={item} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
            <p className="text-sm text-mist/75">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
