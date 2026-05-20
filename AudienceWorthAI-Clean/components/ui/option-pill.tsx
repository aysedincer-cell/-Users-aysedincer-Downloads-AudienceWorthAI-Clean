import { cn } from "@/lib/utils";

export function OptionPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition duration-300",
        active
          ? "border-cyan/60 bg-cyan/18 text-white shadow-neon"
          : "border-white/10 bg-white/5 text-mist/70 hover:border-white/20 hover:bg-white/10 hover:text-white",
      )}
    >
      {label}
    </button>
  );
}
