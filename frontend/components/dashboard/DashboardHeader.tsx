export function DashboardHeader() {
  return (
    <header className="border-b border-zinc-800/80 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Open Banking Analytics
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Credit Utilization Intelligence Dashboard
          </h1>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Open Banking Educational Analytics
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live Simulation
        </div>
      </div>
    </header>
  );
}
