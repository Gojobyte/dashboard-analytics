/**
 * WeeklyBarChart — Graphique en barres des visites de la semaine
 *
 * Affiche les visites totales vs visiteurs uniques pour chaque jour.
 * Utilise un BarChart de Recharts avec deux séries de barres côte à côte.
 */

"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { WeeklyVisit } from "@/data/dashboard";

export function WeeklyBarChart({ data }: { data: WeeklyVisit[] }) {
  return (
    <div className="bg-card rounded-xl p-4 sm:p-6 border border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Visites cette semaine
          </h3>
          <p className="text-xs text-muted mt-1">
            Visites totales vs visiteurs uniques
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="text-muted">Total</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-success" />
            <span className="text-muted">Uniques</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#e2e8f0",
            }}
          />
          <Bar
            dataKey="visits"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
            name="Total"
          />
          <Bar
            dataKey="unique"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
            name="Uniques"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
