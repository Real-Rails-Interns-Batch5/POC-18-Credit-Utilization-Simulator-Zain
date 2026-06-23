import { DashboardCard } from "@/components/ui/DashboardCard";

export function SampleDataSection() {
  return (
    <DashboardCard>
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
        Export
      </p>
      <h2 className="mt-1 text-lg font-semibold text-white">Sample Data</h2>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Download synthetic tradeline data used for educational simulation
        purposes.
      </p>
      <a
        href="/sample_tradelines.csv"
        download
        className="mt-5 inline-flex items-center rounded-lg border border-zinc-700 bg-zinc-800/80 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
      >
        Download Sample Data
      </a>
    </DashboardCard>
  );
}
