type LandingFeatureCardProps = {
  title: string;
  description: string;
  detail: string;
};

export function LandingFeatureCard({
  title,
  description,
  detail,
}: LandingFeatureCardProps) {
  return (
    <article className="group rounded-[2rem] border border-white/10 bg-zinc-950/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-sky-400/20 hover:bg-zinc-900/80">
      <div className="inline-flex rounded-full bg-slate-900/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-sky-300/90 shadow-sm shadow-slate-950/60">
        {title}
      </div>
      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-slate-100">
        {description}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-400">{detail}</p>
    </article>
  );
}
