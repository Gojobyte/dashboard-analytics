/**
 * Sidebar — Menu latéral responsive
 *
 * Sur desktop (lg+) : sidebar fixe à gauche, toujours visible.
 * Sur mobile/tablette : sidebar cachée, s'ouvre avec un bouton hamburger.
 *
 * Le composant utilise un état "open" pour toggler la sidebar mobile.
 * Un overlay sombre apparaît derrière quand elle est ouverte.
 *
 * Framer Motion anime l'ouverture/fermeture en slide depuis la gauche.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  Settings,
  HelpCircle,
  LogOut,
  Activity,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Utilisateurs", href: "/users", icon: Users },
  { label: "Commandes", href: "/orders", icon: ShoppingCart },
  { label: "Activité", href: "/activity", icon: Activity },
];

const bottomItems = [
  { label: "Paramètres", href: "/settings", icon: Settings },
  { label: "Aide", href: "/help", icon: HelpCircle },
];

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground tracking-tight">
              SabilDash
            </h1>
            <p className="text-[10px] text-muted uppercase tracking-widest">
              Analytics
            </p>
          </div>
        </div>
        {/* Bouton fermer — visible uniquement sur mobile */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center hover:bg-card-hover transition-colors"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        )}
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-muted mb-3 px-3">
          Menu
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-muted hover:text-foreground hover:bg-card-hover"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Navigation bas */}
      <div className="p-4 border-t border-border space-y-1">
        {bottomItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted hover:text-foreground hover:bg-card-hover transition-all duration-200"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-danger hover:bg-danger/10 transition-all duration-200 w-full">
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </div>
    </>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Bouton hamburger — visible uniquement sur mobile */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-card-hover transition-colors"
      >
        <Menu className="w-5 h-5 text-foreground" />
      </button>

      {/* Sidebar desktop — toujours visible sur lg+ */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border flex-col z-50">
        <SidebarContent />
      </aside>

      {/* Sidebar mobile — overlay + slide-in */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay sombre */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 z-50"
            />

            {/* Sidebar qui slide depuis la gauche */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border flex flex-col z-50"
            >
              <SidebarContent onClose={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
