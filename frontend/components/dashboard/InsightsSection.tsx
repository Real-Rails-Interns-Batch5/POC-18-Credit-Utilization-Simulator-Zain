import { DashboardCard } from "@/components/ui/DashboardCard";

export function InsightsSection() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <DashboardCard>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Context
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          Why This Matters
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          High utilization may indicate increased borrowing pressure. This
          simulator is educational only and does not represent actual bureau
          scoring models.
        </p>
      </DashboardCard>

      <DashboardCard>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Open Banking
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          Who Controls The Rail
        </h2>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          {["Consumer", "Bank", "Open Banking Provider", "Application"].map(
            (step, index, steps) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-zinc-700 bg-zinc-950/60 px-3 py-2 text-zinc-300">
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <span className="text-zinc-600" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ),
          )}
        </div>
      </DashboardCard>
    </div>
  );
}
