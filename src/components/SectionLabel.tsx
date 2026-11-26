type SectionLabelProps = {
  index: string;
  children: string;
  tone?: "dark" | "light";
};

export function SectionLabel({ index, children, tone = "dark" }: SectionLabelProps) {
  const muted = tone === "dark" ? "text-musgo" : "text-white/80";
  const line = tone === "dark" ? "bg-linha" : "bg-white/40";
  return (
    <p className={`flex items-center gap-4 text-xs font-semibold tracking-[0.08em] ${muted}`}>
      <span>{index}</span>
      <span className={`h-px w-10 ${line}`} />
      <span>{children}</span>
    </p>
  );
}
