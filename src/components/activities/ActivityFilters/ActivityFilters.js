"use client";

import "./ActivityFilters.css";

export default function ActivityFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="activity-filters">
      <div className="activity-filters_search">
        <label htmlFor="activity-search">Rechercher une activité</label>
        <input
          id="activity-search"
          type="search"
          placeholder="Ex. : Tyrolienne, Kayak..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="activity-filters_category">
        <label htmlFor="activity-category">Catégorie</label>
        <select
          id="activity-category"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Toutes les catégories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="activity-filters_sort">
        <label htmlFor="activity-sort">Trier par</label>
        <select
          id="activity-sort"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">Ordre par défaut</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="title-asc">Nom (A à Z)</option>
          <option value="title-desc">Nom (Z à A)</option>
        </select>
      </div>
    </div>
  );
}
