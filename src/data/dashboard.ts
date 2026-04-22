/**
 * Données fictives du dashboard
 *
 * En vrai projet, ces données viendraient d'une API ou base de données.
 * Ici on les met en dur pour la démo — c'est le pattern "data-as-code".
 */

export interface StatCard {
  title: string;
  value: string;
  change: number; // pourcentage de variation (positif = hausse, négatif = baisse)
  icon: string;   // nom de l'icône Lucide
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
}

export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}

export interface RecentOrder {
  id: string;
  client: string;
  product: string;
  amount: number;
  status: "completed" | "pending" | "cancelled";
  date: string;
}

export interface WeeklyVisit {
  day: string;
  visits: number;
  unique: number;
}

// --- Cards de statistiques en haut du dashboard ---
export const stats: StatCard[] = [
  { title: "Revenu total", value: "24.5M FCFA", change: 12.5, icon: "DollarSign" },
  { title: "Utilisateurs", value: "2,847", change: 8.2, icon: "Users" },
  { title: "Commandes", value: "1,234", change: -3.1, icon: "ShoppingCart" },
  { title: "Taux de conversion", value: "3.24%", change: 1.8, icon: "TrendingUp" },
];

// --- Données du graphique revenus vs dépenses (12 mois) ---
export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 1800000, expenses: 1200000 },
  { month: "Fév", revenue: 2100000, expenses: 1350000 },
  { month: "Mar", revenue: 1950000, expenses: 1100000 },
  { month: "Avr", revenue: 2400000, expenses: 1500000 },
  { month: "Mai", revenue: 2200000, expenses: 1400000 },
  { month: "Jun", revenue: 2800000, expenses: 1600000 },
  { month: "Jul", revenue: 2600000, expenses: 1450000 },
  { month: "Aoû", revenue: 2350000, expenses: 1300000 },
  { month: "Sep", revenue: 2900000, expenses: 1700000 },
  { month: "Oct", revenue: 3100000, expenses: 1800000 },
  { month: "Nov", revenue: 2750000, expenses: 1550000 },
  { month: "Déc", revenue: 3400000, expenses: 1900000 },
];

// --- Sources de trafic (pour le camembert) ---
export const trafficSources: TrafficSource[] = [
  { name: "Direct", value: 35, color: "#3b82f6" },
  { name: "Réseaux sociaux", value: 28, color: "#22c55e" },
  { name: "Recherche", value: 22, color: "#f59e0b" },
  { name: "Référents", value: 15, color: "#8b5cf6" },
];

// --- Visites de la semaine (graphique barres) ---
export const weeklyVisits: WeeklyVisit[] = [
  { day: "Lun", visits: 420, unique: 310 },
  { day: "Mar", visits: 380, unique: 280 },
  { day: "Mer", visits: 510, unique: 390 },
  { day: "Jeu", visits: 470, unique: 350 },
  { day: "Ven", visits: 560, unique: 420 },
  { day: "Sam", visits: 320, unique: 240 },
  { day: "Dim", visits: 280, unique: 200 },
];

// --- Commandes récentes (tableau) ---
export const recentOrders: RecentOrder[] = [
  { id: "CMD-001", client: "Ministère de l'Éducation", product: "Site web institutionnel", amount: 2500000, status: "completed", date: "2024-12-15" },
  { id: "CMD-002", client: "Hôtel Le Méridien", product: "Système de réservation", amount: 1800000, status: "completed", date: "2024-12-12" },
  { id: "CMD-003", client: "ONG Sahel Vert", product: "Plateforme de dons", amount: 3200000, status: "pending", date: "2024-12-10" },
  { id: "CMD-004", client: "Pharmacie Centrale", product: "App gestion de stock", amount: 1500000, status: "completed", date: "2024-12-08" },
  { id: "CMD-005", client: "École Internationale", product: "Portail étudiant", amount: 2100000, status: "pending", date: "2024-12-05" },
  { id: "CMD-006", client: "Restaurant Le Sahara", product: "Site vitrine + menu", amount: 800000, status: "cancelled", date: "2024-12-03" },
  { id: "CMD-007", client: "Banque Agricole", product: "Dashboard interne", amount: 4500000, status: "completed", date: "2024-12-01" },
  { id: "CMD-008", client: "Clinique Al-Afia", product: "Gestion patients", amount: 2800000, status: "pending", date: "2024-11-28" },
];
