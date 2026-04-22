/**
 * TrafficPieChart — Camembert des sources de trafic
 *
 * Utilise Recharts PieChart pour afficher d'où viennent les visiteurs :
 * - Direct (bleu)
 * - Réseaux sociaux (vert)
 * - Recherche Google (jaune)
 * - Référents / autres sites (violet)
 *
 * Le camembert est en forme de donut (innerRadius > 0).
 */

"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { TrafficSource } from "@/data/dashboard";

export function TrafficPieChart({ data }: { data: TrafficSource[] }) {
  return (
    <div className="bg-card rounded-xl p-4 sm:p-6 border border-border">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-foreground">
          Sources de trafic
        </h3>
        <p className="text-xs text-muted mt-1">Répartition des visiteurs</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#e2e8f0",
            }}
            formatter={(value) => [`${value}%`]}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Légende sous le graphique */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {data.map((source) => (
          <div key={source.name} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: source.color }}
            />
            <span className="text-xs text-muted">{source.name}</span>
            <span className="text-xs font-medium text-foreground ml-auto">
              {source.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
