"use client";

import { useEffect, useState } from "react";
import {
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

interface TrendPoint {
  date: string;
  band: number;
}

interface RadarPoint {
  skill: string;
  score: number;
}

interface PerformanceChartsProps {
  trend: TrendPoint[];
  radar: RadarPoint[];
}

export function PerformanceCharts({ trend, radar }: PerformanceChartsProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass-card h-[18.5rem] p-5" />
        <div className="glass-card h-[18.5rem] p-5" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="glass-card p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">Progress Line Graph</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis domain={[4, 9]} tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="band"
                stroke="#4f63d6"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: "#4f63d6" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">Skill Radar Chart</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radar}>
              <PolarGrid stroke="#cbd5e1" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
              <Radar dataKey="score" fill="#4f63d6" fillOpacity={0.22} stroke="#4f63d6" strokeWidth={2} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
