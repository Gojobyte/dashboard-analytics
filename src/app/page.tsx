/**
 * Page principale du Dashboard — avec animations
 *
 * Chaque section a une animation d'entrée avec Framer Motion :
 * - whileInView : l'animation se déclenche quand l'élément entre dans le viewport
 * - viewport: { once: true } : l'animation ne joue qu'une fois
 * - transition: { delay } : chaque section arrive avec un léger décalage
 *
 * "use client" car on utilise motion de Framer Motion.
 */

"use client";

import { motion } from "framer-motion";
import { StatsCards } from "@/components/StatsCards";
import { RevenueChart } from "@/components/RevenueChart";
import { TrafficPieChart } from "@/components/TrafficPieChart";
import { WeeklyBarChart } from "@/components/WeeklyBarChart";
import { OrdersTable } from "@/components/OrdersTable";
import {
  stats,
  revenueData,
  trafficSources,
  weeklyVisits,
  recentOrders,
} from "@/data/dashboard";
import { Bell, Search } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">
            Tableau de bord
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Bienvenue, Adoum. Voici vos indicateurs du jour.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Barre de recherche — cachée sur mobile */}
          <div className="hidden md:flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="bg-transparent text-sm text-foreground placeholder:text-muted outline-none w-48"
            />
          </div>

          {/* Notifications */}
          <button className="relative w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-card-hover transition-colors">
            <Bell className="w-4 h-4 text-muted" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-[9px] text-white flex items-center justify-center font-bold">
              3
            </span>
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">
            AS
          </div>
        </div>
      </div>

      {/* Stats Cards — animation gérée dans le composant lui-même */}
      <StatsCards stats={stats} />

      {/* Graphiques — Revenus + Trafic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        <div className="xl:col-span-2">
          <RevenueChart data={revenueData} />
        </div>
        <div>
          <TrafficPieChart data={trafficSources} />
        </div>
      </motion.div>

      {/* Barres semaine + Tableau commandes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 xl:grid-cols-2 gap-6"
      >
        <WeeklyBarChart data={weeklyVisits} />
        <OrdersTable orders={recentOrders} />
      </motion.div>
    </div>
  );
}
