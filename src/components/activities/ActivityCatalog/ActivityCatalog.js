"use client";

import { useState } from "react";
import ActivityCard from "../ActivityCard/ActivityCard";
import ActivityFilters from "../ActivityFilters/ActivityFilters";
import Pagination from "@/components/ui/Pagination/Pagination";
import "./ActivityCatalog.css";

const PAGE_SIZE = 10;

export default function ActivityCatalog({ activities }) {
  // États de la pagination, de la recherche, du filtre et du tri
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Récupération des catégories disponibles
  const categories = [
    ...new Set(activities.map((activity) => activity.category)),
  ].sort((a, b) => a.localeCompare(b, "fr"));

  // Application de la recherche et du filtre
  const filteredActivities = activities.filter((activity) => {
    const matchesSearch = activity.title
      .toLocaleLowerCase("fr")
      .includes(search.trim().toLocaleLowerCase("fr"));

    const matchesCategory =
      category === "all" || activity.category === category;

    return matchesSearch && matchesCategory;
  });

  // Application du tri
  const sortedActivities = [...filteredActivities].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      case "title-asc":
        return a.title.localeCompare(b.title, "fr");

      case "title-desc":
        return b.title.localeCompare(a.title, "fr");

      default:
        return 0;
    }
  });

  // Calcul du nombre total de pages
  const totalPages = Math.ceil(sortedActivities.length / PAGE_SIZE);

  // Sécurisation du numéro de page
  const safeCurrentPage = Math.min(
    Math.max(currentPage, 1),
    Math.max(totalPages, 1),
  );

  // Calcul des index de pagination
  const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;

  // Extraction des activités de la page actuelle
  const paginatedActivities = sortedActivities.slice(startIndex, endIndex);

  return (
    <section className="activity-catalog-section">
      <ActivityFilters
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
        category={category}
        onCategoryChange={(value) => {
          setCategory(value);
          setCurrentPage(1);
        }}
        categories={categories}
        sortBy={sortBy}
        onSortChange={(value) => {
          setSortBy(value);
          setCurrentPage(1);
        }}
      />

      <p className="activity-catalog-section_results" aria-live="polite">
        {filteredActivities.length} activité(s) trouvée(s)
      </p>

      {sortedActivities.length > 0 ? (
        <>
          <div className="activity-catalog">
            {paginatedActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>

          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <p className="activity-catalog-section_empty">
          Aucune activité ne correspond à votre recherche. Essayez une autre
          recherche ou catégorie.
        </p>
      )}
    </section>
  );
}
