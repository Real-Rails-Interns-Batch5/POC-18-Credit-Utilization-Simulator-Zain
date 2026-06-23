export const CREDIT_LIMIT = 10_000;
export const ORIGINAL_UTILIZATION = 30;
export const DEFAULT_BALANCE = 3000;
export const DEFAULT_MONTHLY_PAYMENT = 300;

export type ScoreBand = "Excellent" | "Good" | "Fair" | "Poor";

export type ScenarioName = "Aggressive" | "Moderate" | "Minimum";

export type Scenario = {
  name: ScenarioName;
  multiplier: number;
  badge: string;
};

export const SCENARIOS: Scenario[] = [
  { name: "Aggressive", multiplier: 1.5, badge: "Fastest Payoff" },
  { name: "Moderate", multiplier: 1, badge: "Balanced" },
  { name: "Minimum", multiplier: 0.5, badge: "Lowest Payment" },
];

export type TrendPoint = {
  month: string;
  utilization: number;
};

export const BASE_TREND_DATA: TrendPoint[] = [
  { month: "Jan", utilization: 22 },
  { month: "Feb", utilization: 28 },
  { month: "Mar", utilization: 35 },
  { month: "Apr", utilization: 42 },
  { month: "May", utilization: 55 },
];

export function getScoreBand(value: number): ScoreBand {
  if (value <= 10) return "Excellent";
  if (value <= 30) return "Good";
  if (value <= 50) return "Fair";
  return "Poor";
}

export function getScoreTextColor(value: number): string {
  if (value <= 10) return "text-emerald-400";
  if (value <= 30) return "text-sky-400";
  if (value <= 50) return "text-amber-400";
  return "text-rose-400";
}

export function getScoreBadgeStyles(value: number): string {
  if (value <= 10) {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  }
  if (value <= 30) {
    return "border-sky-500/30 bg-sky-500/10 text-sky-300";
  }
  if (value <= 50) {
    return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  }
  return "border-rose-500/30 bg-rose-500/10 text-rose-300";
}

export function getRiskIndicatorColor(value: number): string {
  if (value <= 10) return "bg-emerald-500";
  if (value <= 30) return "bg-sky-500";
  if (value <= 50) return "bg-amber-500";
  return "bg-rose-500";
}

export function getRiskLabel(value: number): string {
  if (value <= 10) return "Low Risk";
  if (value <= 30) return "Moderate Risk";
  if (value <= 50) return "Elevated Risk";
  return "High Risk";
}

export function getMonthsToPayOff(balance: number, payment: number): number {
  if (payment <= 0 || balance <= 0) return 0;
  return Math.ceil(balance / payment);
}

export function getNewUtilization(balance: number, payment: number): number {
  const remainingBalance = Math.max(0, balance - payment);
  return Math.round((remainingBalance / CREDIT_LIMIT) * 100);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildTrendData(currentUtilization: number): TrendPoint[] {
  return [
    ...BASE_TREND_DATA,
    { month: "Jun", utilization: currentUtilization },
  ];
}
