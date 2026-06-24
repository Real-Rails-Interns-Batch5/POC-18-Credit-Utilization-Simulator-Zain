type LandingStatCardProps = {
  value: string;
  label: string;
};

export function LandingStatCard({ value, label }: LandingStatCardProps) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-zinc-950/80 p-6 shadow-lg shadow-black/20 backdrop-blur-xl">
      <p className="text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
        {value}
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-500">
        {label}
      </p>
    </div>
  );
}
