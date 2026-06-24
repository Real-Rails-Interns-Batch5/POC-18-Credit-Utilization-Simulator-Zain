type LandingTimelineItemProps = {
  step: number;
  title: string;
  description: string;
};

export function LandingTimelineItem({
  step,
  title,
  description,
}: LandingTimelineItemProps) {
  return (
    <li className="relative pl-14 sm:pl-16">
      <div className="absolute left-0 top-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/95 text-sm font-semibold text-sky-300/90 shadow-lg shadow-black/20">
        {step}
      </div>
      <div className="rounded-3xl border border-white/10 bg-zinc-950/80 p-6 shadow-lg shadow-black/20 backdrop-blur-xl">
        <h4 className="text-xl font-semibold text-slate-100">{title}</h4>
        <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
      </div>
    </li>
  );
}
