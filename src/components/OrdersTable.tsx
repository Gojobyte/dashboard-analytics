/**
 * OrdersTable — Tableau des commandes récentes
 *
 * Affiche les commandes sous forme de tableau HTML stylé.
 * Chaque ligne montre : ID, client, produit, montant, statut, date.
 *
 * Le statut a un badge coloré :
 * - completed (vert) = terminé
 * - pending (jaune) = en attente
 * - cancelled (rouge) = annulé
 */

import type { RecentOrder } from "@/data/dashboard";

const statusConfig = {
  completed: { label: "Terminé", className: "text-success bg-success/10" },
  pending: { label: "En attente", className: "text-warning bg-warning/10" },
  cancelled: { label: "Annulé", className: "text-danger bg-danger/10" },
};

function formatCFA(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function OrdersTable({ orders }: { orders: RecentOrder[] }) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">
          Commandes récentes
        </h3>
        <p className="text-xs text-muted mt-1">
          Les 8 dernières commandes
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3">
                ID
              </th>
              <th className="text-left text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3">
                Client
              </th>
              <th className="text-left text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3 hidden md:table-cell">
                Produit
              </th>
              <th className="text-right text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3">
                Montant
              </th>
              <th className="text-center text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3">
                Statut
              </th>
              <th className="text-right text-[10px] uppercase tracking-wider text-muted font-medium px-6 py-3 hidden lg:table-cell">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const status = statusConfig[order.status];
              return (
                <tr
                  key={order.id}
                  className="border-b border-border/50 hover:bg-card-hover transition-colors"
                >
                  <td className="px-6 py-4 text-xs font-mono text-accent">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">
                    {order.client}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted hidden md:table-cell">
                    {order.product}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground text-right font-medium">
                    {formatCFA(order.amount)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block text-[10px] font-medium px-2.5 py-1 rounded-full ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-muted text-right hidden lg:table-cell">
                    {formatDate(order.date)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
