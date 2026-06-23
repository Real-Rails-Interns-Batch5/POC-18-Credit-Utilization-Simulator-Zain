import {
  CREDIT_LIMIT,
  formatCurrency,
  getScoreBand,
  getScoreTextColor,
} from "@/lib/credit";

type KpiSectionProps = {
  utilization: number;
  monthlyPayment: number;
};

type KpiCardProps = {
  label: string;
  value: string;
  indicatorClass: string;
  gradientClass: string;
  valueClass?: string;
};

function KpiCard({
  label,
  value,
  indicatorClass,
  gradientClass,
  valueClass = "text-white",
}: KpiCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-zinc-800/80 bg-gradient-to-br ${gradientClass} p-5 backdrop-blur-sm`}
    >
      <div
        className={`absolute left-0 top-0 h-full w-1 ${indicatorClass}`}
      />
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <p className={`mt-3 text-4xl font-semibold tracking-tight ${valueClass}`}>
        {value}
      </p>
    </div>
  );
}

export function KpiSection({ utilization, monthlyPayment }: KpiSectionProps) {
  const scoreBand = getScoreBand(utilization);
  const scoreColor = getScoreTextColor(utilization);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        label="Current Utilization"
        value={`${utilization}%`}
        indicatorClass="bg-sky-500"
        gradientClass="from-sky-950/30 to-zinc-900/80"
      />
      <KpiCard
        label="Score Band"
        value={scoreBand}
        indicatorClass="bg-emerald-500"
        gradientClass="from-emerald-950/20 to-zinc-900/80"
        valueClass={scoreColor}
      />
      <KpiCard
        label="Credit Limit"
        value={formatCurrency(CREDIT_LIMIT)}
        indicatorClass="bg-violet-500"
        gradientClass="from-violet-950/20 to-zinc-900/80"
      />
      <KpiCard
        label="Monthly Payment"
        value={formatCurrency(monthlyPayment)}
        indicatorClass="bg-zinc-400"
        gradientClass="from-zinc-800/40 to-zinc-900/80"
      />
    </div>
  );
}
