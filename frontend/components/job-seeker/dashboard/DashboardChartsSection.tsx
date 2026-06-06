"use client";

import type { ChartDataPoint } from "../types";

const weeklyApplications: ChartDataPoint[] = [
  { label: "Mon", value: 2 },
  { label: "Tue", value: 5 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 8 },
  { label: "Fri", value: 4 },
  { label: "Sat", value: 1 },
  { label: "Sun", value: 0 },
];

const matchDistribution: ChartDataPoint[] = [
  { label: "90%+", value: 12 },
  { label: "70-89%", value: 28 },
  { label: "50-69%", value: 41 },
  { label: "<50%", value: 25 },
];

function BarChart({
  data,
  barClassName,
}: {
  data: ChartDataPoint[];
  barClassName: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex h-40 items-end justify-between gap-2 pt-4">
      {data.map((point) => (
        <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-28 w-full items-end justify-center">
            <div
              className={`w-full max-w-8 rounded-t-lg transition-all ${barClassName}`}
              style={{ height: `${(point.value / max) * 100}%`, minHeight: point.value ? 8 : 4 }}
            />
          </div>
          <span className="text-[10px] font-medium text-gray-500">{point.label}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data }: { data: ChartDataPoint[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ["#2A65F5", "#19D7B5", "#8B5CF6", "#F59E0B"];
  let offset = 0;

  const segments = data.map((item, index) => {
    const percent = (item.value / total) * 100;
    const segment = { ...item, percent, color: colors[index % colors.length], offset };
    offset += percent;
    return segment;
  });

  const gradient = segments
    .map(
      (segment) =>
        `${segment.color} ${segment.offset}% ${segment.offset + segment.percent}%`
    )
    .join(", ");

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="relative size-32 rounded-full"
        style={{ background: `conic-gradient(${gradient})` }}
      >
        <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white">
          <span className="text-2xl font-bold text-gray-900">{total}</span>
          <span className="text-[10px] font-medium text-gray-500">Matches</span>
        </div>
      </div>

      <div className="grid w-full gap-2 sm:max-w-[180px]">
        {segments.map((segment) => (
          <div key={segment.label} className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-gray-600">{segment.label}</span>
            </div>
            <span className="font-semibold text-gray-900">{segment.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardChartsSection() {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-1 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Weekly Applications</h3>
            <p className="text-xs text-gray-500">Track your job search momentum</p>
          </div>
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-[#2A65F5]">
            Last 7 days
          </span>
        </div>
        <BarChart data={weeklyApplications} barClassName="bg-linear-to-t from-[#2A65F5] to-[#19D7B5]" />
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="mb-1">
          <h3 className="text-sm font-bold text-gray-900">Match Distribution</h3>
          <p className="text-xs text-gray-500">How well jobs align with your profile</p>
        </div>
        <DonutChart data={matchDistribution} />
      </div>
    </section>
  );
}
