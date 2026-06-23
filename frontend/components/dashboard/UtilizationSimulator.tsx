import { DashboardCard } from "@/components/ui/DashboardCard";
import {
  getRiskIndicatorColor,
  getRiskLabel,
  getScoreBand,
  getScoreBadgeStyles,
} from "@/lib/credit";

type UtilizationSimulatorProps = {
  utilization: number;
  onUtilizationChange: (value: number) => void;
};

export function UtilizationSimulator({
  utilization,
  onUtilizationChange,
}: UtilizationSimulatorProps) {
  const scoreBand = getScoreBand(utilization);
  const riskColor = getRiskIndicatorColor(utilization);

  return (
    <DashboardCard variant="elevated" className="p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Interactive Model
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Utilization Simulator
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Adjust utilization to model how balance-to-limit ratios affect
            synthetic score band classifications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${getScoreBadgeStyles(utilization)}`}
          >
            {scoreBand}
          </span>
          <span className="inline-flex rounded-full border border-zinc-700 bg-zinc-800/80 px-3 py-1 text-xs font-medium text-zinc-300">
            {getRiskLabel(utilization)}
          </span>
        </div>
      </div>

      <div className="mb-10 flex flex-col items-center justify-center rounded-xl border border-zinc-800/80 bg-zinc-950/50 px-6 py-10">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Current Utilization
        </p>
        <p className="mt-3 text-6xl font-semibold tracking-tight text-white sm:text-7xl">
          {utilization}
          <span className="text-3xl text-zinc-500 sm:text-4xl">%</span>
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={utilization}
          onChange={(event) =>
            onUtilizationChange(Number(event.target.value))
          }
          className="utilization-slider w-full"
          aria-label="Credit utilization percentage"
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Risk Indicator</span>
            <span className="text-zinc-400">{getRiskLabel(utilization)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${riskColor}`}
              style={{ width: `${utilization}%` }}
            />
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
