import ActivityCatalog from "@/components/activities/ActivityCatalog/ActivityCatalog";
import activities from "@/data/mock/activities";

export const metadata = {
  title: "Nos activités | Parkeo",
  description:
    "Découvrez toutes les activités proposées par Parkeo et préparez votre prochaine aventure.",
};

export default function ActivitiesPage() {
  return (
    <section className="container">
      <div className="activities-page-header">
        <span className="activities-page-eyebrow">EXPLOREZ LE PARC</span>
        <h1>Découvrez nos activités</h1>
        <p>Des expériences uniques pour tous les goûts et toutes les envies.</p>
      </div>

      <ActivityCatalog activities={activities} />
    </section>
  );
}
