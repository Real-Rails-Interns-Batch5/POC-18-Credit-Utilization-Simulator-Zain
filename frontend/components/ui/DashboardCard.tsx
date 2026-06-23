import type { ReactNode } from "react";

type DashboardCardProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "elevated" | "glass";
};

const variantStyles: Record<NonNullable<DashboardCardProps["variant"]>, string> =
  {
    default:
      "border-zinc-800/80 bg-zinc-900/70 backdrop-blur-sm shadow-lg shadow-black/20",
    elevated:
      "border-zinc-700/60 bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 backdrop-blur-md shadow-xl shadow-black/30",
    glass:
      "border-white/10 bg-zinc-900/40 backdrop-blur-xl shadow-2xl shadow-black/40",
  };

export function DashboardCard({
  children,
  className = "",
  variant = "default",
}: DashboardCardProps) {
  return (
    <section
      className={`rounded-xl border p-6 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
