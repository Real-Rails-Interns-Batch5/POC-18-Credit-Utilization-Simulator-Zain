import { DashboardCard } from "@/components/ui/DashboardCard";
import {
  formatCurrency,
  getMonthsToPayOff,
  getNewUtilization,
  SCENARIOS,
  type ScenarioName,
} from "@/lib/credit";

type RepaymentPlannerProps = {
  currentBalance: number;
  monthlyPayment: number;
  onBalanceChange: (value: number) => void;
  onPaymentChange: (value: number) => void;
};

const scenarioStyles: Record<
  ScenarioName,
  { border: string; badge: string; accent: string }
> = {
  Aggressive: {
    border: "border-emerald-500/20",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    accent: "from-emerald-950/30 to-zinc-950/80",
  },
  Moderate: {
    border: "border-sky-500/20",
    badge: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    accent: "from-sky-950/30 to-zinc-950/80",
  },
  Minimum: {
    border: "border-zinc-600/40",
    badge: "border-zinc-600/40 bg-zinc-800/80 text-zinc-300",
    accent: "from-zinc-800/30 to-zinc-950/80",
  },
};

export function RepaymentPlanner({
  currentBalance,
  monthlyPayment,
  onBalanceChange,
  onPaymentChange,
}: RepaymentPlannerProps) {
  return (
    <DashboardCard>
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Scenario Modeling
        </p>
        <h2 className="mt-1 text-xl font-semibold text-white">
          Repayment Scenario Planner
        </h2>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="current-balance"
            className="text-xs font-medium uppercase tracking-wider text-zinc-500"
          >
            Current Balance
          </label>
          <input
            id="current-balance"
            type="number"
            min="0"
            value={currentBalance}
            onChange={(event) => onBalanceChange(Number(event.target.value))}
            className="dashboard-input mt-2"
          />
        </div>

        <div>
          <label
            htmlFor="monthly-payment"
            className="text-xs font-medium uppercase tracking-wider text-zinc-500"
          >
            Monthly Payment
          </label>
          <input
            id="monthly-payment"
            type="number"
            min="0"
            value={monthlyPayment}
            onChange={(event) => onPaymentChange(Number(event.target.value))}
            className="dashboard-input mt-2"
          />
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {SCENARIOS.map((scenario) => {
          const styles = scenarioStyles[scenario.name];
          const scenarioPayment = monthlyPayment * scenario.multiplier;
          const monthsToPayOff = getMonthsToPayOff(
            currentBalance,
            scenarioPayment,
          );
          const newUtilization = getNewUtilization(
            currentBalance,
            scenarioPayment,
          );

          const metrics = [
            {
              label: "Monthly Payment",
              value: formatCurrency(scenarioPayment),
            },
            {
              label: "Months To Pay Off",
              value: String(monthsToPayOff),
            },
            {
              label: "New Utilization",
              value: `${newUtilization}%`,
            },
          ];

          return (
            <div
              key={scenario.name}
              className={`rounded-xl border bg-gradient-to-br p-3.5 ${styles.border} ${styles.accent}`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">
                  {scenario.name}
                </h3>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${styles.badge}`}
                >
                  {scenario.badge}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-lg border border-zinc-800/60 bg-zinc-950/30 px-2 py-2.5">
                {metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0 text-center">
                    <p className="truncate text-[10px] uppercase tracking-wide text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 truncate text-base font-semibold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}
