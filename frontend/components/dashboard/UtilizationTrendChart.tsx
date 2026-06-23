"use client";

import { DashboardCard } from "@/components/ui/DashboardCard";
import { buildTrendData } from "@/lib/credit";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type UtilizationTrendChartProps = {
  utilization: number;
};

type ChartTooltipProps = {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
};

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900/95 px-3 py-2 shadow-xl backdrop-blur-sm">
      <p className="text-xs text-zinc-400">{label}</p>
      <p className="text-sm font-semibold text-white">
        {payload[0].value}% utilization
      </p>
    </div>
  );
}

export function UtilizationTrendChart({
  utilization,
}: UtilizationTrendChartProps) {
  const data = buildTrendData(utilization);

  return (
    <DashboardCard>
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Historical View
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          Utilization Trend
        </h2>
        <p className="mt-1 text-sm text-zinc-500">Last 6 months</p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#3f3f46"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 12 }}
            />
            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 12 }}
              tickFormatter={(value: number) => `${value}%`}
            />
            <Tooltip content={<ChartTooltip />} />
            <Line
              type="monotone"
              dataKey="utilization"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={{ fill: "#38bdf8", strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: "#7dd3fc", stroke: "#0ea5e9" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </DashboardCard>
  );
}
