
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./DashboardSidebar.css";

const navigationItems = [
  {
    label: "Vue d'ensemble",
    href: "/espace-personnel",
    icon: "⌂",
  },
  {
    label: "Mon profil",
    href: "/profil",
    icon: "♙",
  },
  {
    label: "Mes réservations",
    href: "/reservations",
    icon: "▣",
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar_brand">
        <Link href="/" aria-label="Retour à l'accueil Parkeo">
          PARKEO<span>.</span>
        </Link>
        <p>Espace personnel</p>
      </div>

      <nav
        className="dashboard-sidebar_navigation"
        aria-label="Navigation de l'espace personnel"
      >
        <p className="dashboard-sidebar_section-title">
          MENU PRINCIPAL
        </p>

        {navigationItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`dashboard-sidebar_link ${
                isActive ? "dashboard-sidebar_link-active" : ""
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className="dashboard-sidebar_icon"
                aria-hidden="true"
              >
                {item.icon}
              </span>

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="dashboard-sidebar_footer">
        <p>PARKEO</p>
        <span>Vivez l&apos;expérience. Réservez l&apos;aventure.</span>
      </div>
    </aside>
  );
}
