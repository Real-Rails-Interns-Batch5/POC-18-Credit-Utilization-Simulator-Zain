import type { ReactNode } from "react";

type LandingPreviewCardProps = {
  title: string;
  value: string;
  description: string;
  badge: string;
  className?: string;
};

export function LandingPreviewCard({
  title,
  value,
  description,
  badge,
  className = "",
}: LandingPreviewCardProps) {
  return (
    <div
      className={`group rounded-[2rem] border border-white/10 bg-zinc-950/75 p-6 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-all duration-500 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            {title}
          </p>
          <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-100">
            {value}
          </p>
        </div>
        <span className="rounded-full bg-slate-800/90 px-3 py-1 text-xs uppercase tracking-[0.3em] text-sky-300/90">
          {badge}
        </span>
      </div>
      <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
