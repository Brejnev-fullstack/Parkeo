
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./DashboardHeader.css";

const pageInformation = {
  "/espace-personnel": {
    title: "Mon espace personnel",
    subtitle: "Gérez votre compte et retrouvez toutes vos aventures.",
    breadcrumb: "VUE D'ENSEMBLE",
  },
  "/profil": {
    title: "Mon profil",
    subtitle: "Consultez et gérez vos informations personnelles.",
    breadcrumb: "MON PROFIL",
  },
  "/reservations": {
    title: "Mes réservations",
    subtitle: "Retrouvez et suivez toutes vos expériences Parkeo.",
    breadcrumb: "MES RÉSERVATIONS",
  },
};

export default function DashboardHeader() {
  const pathname = usePathname();

  const currentPage = pageInformation[pathname] || {
    title: "Espace personnel",
    subtitle: "Bienvenue dans votre espace Parkeo.",
    breadcrumb: "ESPACE PERSONNEL",
  };

  return (
    <header className="dashboard-header">
      <div className="dashboard-header_heading">
        <p className="dashboard-header_breadcrumb">
          PARKEO / {currentPage.breadcrumb}
        </p>

        <h1>{currentPage.title}</h1>

        <p className="dashboard-header_subtitle">
          {currentPage.subtitle}
        </p>
      </div>

      <div className="dashboard-header_account">
        <div
          className="dashboard-header_avatar"
          aria-hidden="true"
        >
          U
        </div>

        <div className="dashboard-header_user">
          <span>Utilisateur test</span>
          <small>Mon compte</small>
        </div>

        <Link
          href="/profil"
          className="dashboard-header_profile-link"
          aria-label="Accéder à mon profil"
        >
          →
        </Link>
      </div>
    </header>
  );
}
