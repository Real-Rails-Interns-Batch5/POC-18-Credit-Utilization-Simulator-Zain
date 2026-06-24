"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LandingFeatureCard } from "@/components/landing/LandingFeatureCard";
import { LandingPreviewCard } from "@/components/landing/LandingPreviewCard";
import { LandingStatCard } from "@/components/landing/LandingStatCard";
import { LandingTimelineItem } from "@/components/landing/LandingTimelineItem";

const containerVariants: any = {
  initial: { opacity: 0, y: 32 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: "easeInOut" },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.35, ease: "easeInOut" } },
};

const entryVariants: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: "easeInOut" },
  }),
};

export default function Home() {
  const [isLeaving, setIsLeaving] = useState(false);
  const router = useRouter();

  const stats = useMemo(
    () => [
      { value: "$10,000", label: "Credit Limit" },
      { value: "30%", label: "Utilization Baseline" },
      { value: "3", label: "Repayment Strategies" },
      { value: "6 Months", label: "Trend Analysis" },
    ],
    []
  );

  const features = useMemo(
    () => [
      {
        title: "Utilization Simulator",
        description: "Model how balance changes move credit utilization and synthetic scoring across risk bands.",
        detail: "Experiment with target utilization scenarios and see immediate score impact for strategic credit planning.",
      },
      {
        title: "Repayment Scenario Planner",
        description: "Align payment strategies with enterprise-level credit performance goals.",
        detail: "Compare repayment paths by cash flow, payoff horizon, and scoring sensitivity.",
      },
      {
        title: "Open Banking Analytics",
        description: "Understand account-level cash flow and credit behavior in a single view.",
        detail: "Leverage synthetic score insights from Open Banking signals for smarter portfolio decisions.",
      },
    ],
    []
  );

  const previews = useMemo(
    () => [
      {
        title: "Utilization",
        value: "28%",
        description: "Optimized target zone for premium scoring.",
        badge: "Live",
      },
      {
        title: "Score Band",
        value: "A-",
        description: "Synthesized score clusters for trend-based decisions.",
        badge: "Model",
      },
      {
        title: "Repayment",
        value: "$760",
        description: "Projected monthly plan for credit resiliency.",
        badge: "Plan",
      },
      {
        title: "Trend",
        value: "+18%",
        description: "Live movement across six months of utilization data.",
        badge: "6M",
      },
    ],
    []
  );

  const timeline = useMemo(
    () => [
      { step: 1, title: "Adjust utilization", description: "Set target exposure levels and quantify the impact on credit position." },
      { step: 2, title: "Compare impact", description: "Benchmark synthetic score bands and sector risk thresholds simultaneously." },
      { step: 3, title: "Analyze repayment plans", description: "Measure affordability and payoff dynamics across repayment models." },
      { step: 4, title: "Learn Open Banking concepts", description: "Surface cash flow signals, account behavior, and digital finance intelligence." },
    ],
    []
  );

  const goToDashboard = () => {
    setIsLeaving(true);
    window.requestAnimationFrame(() => {
      setTimeout(() => router.push("/dashboard"), 420);
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-zinc-950 text-slate-100">
      <AnimatePresence mode="wait">
        {!isLeaving ? (
          <motion.main
            key="landing"
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_40%),radial-gradient(circle_at_top_left,rgba(139,92,246,0.08),transparent_30%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.1),transparent_25%)]" />

            <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10 sm:px-8 lg:px-10">
              <header className="flex flex-col gap-4 pt-6 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="inline-flex rounded-full border border-slate-700/90 bg-white/5 px-4 py-2 text-sm tracking-[0.25em] text-sky-300/90 backdrop-blur">
                    Credit Intelligence Platform
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goToDashboard}
                  className="inline-flex items-center justify-center rounded-full bg-slate-100/5 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.24em] text-slate-100 transition hover:bg-slate-100/10"
                >
                  Dashboard
                </button>
              </header>

              <section className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_minmax(360px,0.95fr)] lg:items-center">
                <motion.div custom={0} variants={entryVariants} initial="hidden" animate="visible" className="space-y-8">
                  <div className="max-w-3xl space-y-6">
                    <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">
                      Fintech analytics for credit leaders
                    </p>
                    <h1 className="text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                      Credit Utilization Intelligence
                    </h1>
                    <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                      Explore how credit utilization impacts synthetic score bands, repayment strategies, and Open Banking analytics.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row">
                    <button
                      type="button"
                      onClick={goToDashboard}
                      className="inline-flex h-14 items-center justify-center rounded-full bg-sky-400 px-8 text-sm font-semibold text-zinc-950 transition hover:bg-sky-300"
                    >
                      Launch Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                      className="inline-flex h-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 px-8 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-white/10"
                    >
                      Learn More
                    </button>
                  </div>
                </motion.div>

                <motion.div custom={1} variants={entryVariants} initial="hidden" animate="visible" className="relative isolate rounded-[2.5rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-500/5 opacity-60" />
                  <div className="relative grid gap-5 sm:grid-cols-2">
                    {previews.map((preview, index) => (
                      <motion.div
                        key={preview.title}
                        animate={{ y: [0, index % 2 === 0 ? -10 : 10, 0], scale: [1, 1.015, 1] }}
                        transition={{ duration: 6 + index * 0.2, ease: "easeInOut", repeat: Infinity, delay: index * 0.15 }}
                      >
                        <LandingPreviewCard {...preview} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </section>

              <section id="features" className="mt-24 space-y-12">
                <div className="max-w-3xl space-y-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">Capabilities</p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Built for modern credit operations and analytics teams.
                  </h2>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  {features.map((feature, index) => (
                    <motion.div key={feature.title} custom={0.15 + index * 0.1} variants={entryVariants} initial="hidden" animate="visible">
                      <LandingFeatureCard {...feature} />
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="mt-24 overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-950/70 p-10 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">Performance metrics</p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      Real-time analytics for confident credit decisions.
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {stats.map((stat, index) => (
                      <motion.div key={stat.label} custom={0.2 + index * 0.1} variants={entryVariants} initial="hidden" animate="visible">
                        <LandingStatCard value={stat.value} label={stat.label} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="mt-24">
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">How it works</p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">A four-step intelligence workflow.</h2>
                </div>

                <ul className="mt-10 space-y-6">
                  {timeline.map((item, index) => (
                    <motion.li key={item.step} custom={0.25 + index * 0.1} variants={entryVariants} initial="hidden" animate="visible">
                      <LandingTimelineItem {...item} />
                    </motion.li>
                  ))}
                </ul>
              </section>

              <section className="mt-24 rounded-[2.5rem] border border-slate-800/80 bg-gradient-to-br from-zinc-950/90 to-slate-950/80 p-14 text-center shadow-2xl shadow-black/30 backdrop-blur-xl">
                <div className="mx-auto max-w-2xl space-y-6">
                  <p className="text-base uppercase tracking-[0.3em] text-sky-300/80">Take the next step</p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    Ready to explore the dashboard?
                  </h2>
                  <button
                    type="button"
                    onClick={goToDashboard}
                    className="inline-flex h-16 items-center justify-center rounded-full bg-sky-400 px-10 text-base font-semibold text-zinc-950 transition hover:bg-sky-300"
                  >
                    Enter Dashboard
                  </button>
                </div>
              </section>
            </div>
          </motion.main>
        ) : (
          <motion.div
            className="fixed inset-0 z-50 bg-zinc-950"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
