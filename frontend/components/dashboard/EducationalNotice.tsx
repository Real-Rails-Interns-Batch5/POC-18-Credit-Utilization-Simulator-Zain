export function EducationalNotice() {
  return (
    <div className="rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-950/40 via-zinc-900/60 to-zinc-900/60 px-5 py-4 backdrop-blur-sm">
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-sm font-semibold text-amber-300">
          !
        </div>
        <div>
          <h2 className="text-sm font-semibold text-amber-100">
            Educational Simulation Notice
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-amber-100/70">
            This tool uses synthetic score bands and simplified calculations
            for educational purposes only. It does not calculate actual
            FICO®, VantageScore®, or bureau credit scores.
          </p>
        </div>
      </div>
    </div>
  );
}
