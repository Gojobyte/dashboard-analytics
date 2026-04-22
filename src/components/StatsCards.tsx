/**
 * StatsCards — Les 4 cartes de statistiques animées
 *
 * Chaque carte apparaît avec une animation de fade-in + slide-up
 * grâce à Framer Motion. Le delay augmente pour chaque carte
 * (effet cascade / staggered).
 */

"use client";

import { motion } from "framer-motion";
import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import type { StatCard } from "@/data/dashboard";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
};

export function StatsCards({ stats }: { stats: StatCard[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((stat, index) => {
        const Icon = iconMap[stat.icon] || TrendingUp;
        const isPositive = stat.change >= 0;

        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-card rounded-xl p-5 sm:p-6 border border-border hover:border-accent/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                  isPositive
                    ? "text-success bg-success/10"
                    : "text-danger bg-danger/10"
                }`}
              >
                {isPositive ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {Math.abs(stat.change)}%
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.title}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
