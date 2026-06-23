import { DashboardCard } from "@/components/ui/DashboardCard";
import { CREDIT_LIMIT, DEFAULT_BALANCE } from "@/lib/credit";

export function UtilizationCalculation() {
  return (
    <DashboardCard>
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
        Methodology
      </p>
      <h2 className="mt-1 text-lg font-semibold text-white">
        How Utilization Is Calculated
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Credit utilization measures how much of your available credit is
        currently being used.
      </p>

      <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3">
        <p className="font-mono text-sm text-zinc-200">
          Utilization = Balance ÷ Credit Limit × 100
        </p>
      </div>

      <div className="mt-5 space-y-1 text-sm">
        <p className="text-zinc-300">Example:</p>
        <p className="text-zinc-500">
          Balance = ${DEFAULT_BALANCE.toLocaleString()}
        </p>
        <p className="text-zinc-500">
          Credit Limit = ${CREDIT_LIMIT.toLocaleString()}
        </p>
        <p className="mt-2 font-medium text-white">Utilization = 30%</p>
      </div>
    </DashboardCard>
  );
}
