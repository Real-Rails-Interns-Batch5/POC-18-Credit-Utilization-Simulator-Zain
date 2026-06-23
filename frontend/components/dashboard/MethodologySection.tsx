type SourceBadgeProps = {
  label: string;
  description: string;
  accentClass: string;
};

function SourceBadge({ label, description, accentClass }: SourceBadgeProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4">
      <span
        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wider ${accentClass}`}
      >
        {label}
      </span>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
        {description}
      </p>
    </div>
  );
}

export function MethodologySection() {
  return (
    <footer className="rounded-xl border border-zinc-800/80 bg-gradient-to-br from-zinc-950/80 to-zinc-900/60 p-6 backdrop-blur-sm">
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          References
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          Data Sources & Methodology
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SourceBadge
          label="CFPB"
          description="Consumer Financial Protection Bureau datasets."
          accentClass="border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
        />
        <SourceBadge
          label="FRED"
          description="Federal Reserve Economic Data indicators."
          accentClass="border-sky-500/30 bg-sky-500/10 text-sky-300"
        />
        <SourceBadge
          label="Synthetic Tradelines"
          description="Educational mock data used for simulation."
          accentClass="border-amber-500/30 bg-amber-500/10 text-amber-300"
        />
      </div>
    </footer>
  );
}
