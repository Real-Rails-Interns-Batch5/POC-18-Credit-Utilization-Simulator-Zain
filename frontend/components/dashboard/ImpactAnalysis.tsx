import { DashboardCard } from "@/components/ui/DashboardCard";
import {
  getScoreBand,
  getScoreBadgeStyles,
  getScoreTextColor,
} from "@/lib/credit";

type ImpactAnalysisProps = {
  previousUtilization: number;
  currentUtilization: number;
};

function ChangeIndicator({ change }: { change: number }) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${
        isNeutral
          ? "border-zinc-700 bg-zinc-800/80 text-zinc-300"
          : isPositive
            ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
      }`}
    >
      {!isNeutral && (
        <span aria-hidden="true">{isPositive ? "↑" : "↓"}</span>
      )}
      {isNeutral ? "No change" : `${Math.abs(change)}%`}
    </div>
  );
}

export function ImpactAnalysis({
  previousUtilization,
  currentUtilization,
}: ImpactAnalysisProps) {
  const utilizationChange = currentUtilization - previousUtilization;
  const previousBand = getScoreBand(previousUtilization);
  const currentBand = getScoreBand(currentUtilization);

  return (
    <DashboardCard>
      <div className="mb-5">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Comparative Analysis
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          Impact Analysis
        </h2>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Previous
            </p>
            <p className="mt-2 text-2xl font-semibold text-zinc-300">
              {previousUtilization}%
            </p>
            <p className="mt-1 text-sm text-zinc-500">Utilization</p>
          </div>

          <div className="flex flex-col items-center gap-1 text-zinc-600">
            <span className="text-lg" aria-hidden="true">
              →
            </span>
          </div>

          <div className="rounded-lg border border-zinc-700/80 bg-zinc-900/80 p-4">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Current
            </p>
            <p
              className={`mt-2 text-2xl font-semibold ${getScoreTextColor(currentUtilization)}`}
            >
              {currentUtilization}%
            </p>
            <p className="mt-1 text-sm text-zinc-500">Utilization</p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/40 px-4 py-3">
          <span className="text-sm text-zinc-400">Utilization Change</span>
          <ChangeIndicator change={utilizationChange} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-4">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Previous Score Band
            </p>
            <span
              className={`mt-3 inline-flex rounded-full border px-3 py-1 text-sm font-medium ${getScoreBadgeStyles(previousUtilization)}`}
            >
              {previousBand}
            </span>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/40 p-4">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Current Score Band
            </p>
            <span
              className={`mt-3 inline-flex rounded-full border px-3 py-1 text-sm font-medium ${getScoreBadgeStyles(currentUtilization)}`}
            >
              {currentBand}
            </span>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
