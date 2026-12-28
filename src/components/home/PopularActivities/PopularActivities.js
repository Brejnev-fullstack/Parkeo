import Link from "next/link";

import Card from "@/components/ui/Card/Card";
import activities from "@/data/mock/activities";

import "./PopularActivities.css";

export default function PopularActivities() {
  return (
    <section className="popular-activities">
      <div className="container">
        {/* Section heading */}
        <div className="popular-activities_heading">
          <span className="popular-activities_eyebrow">EXPLOREZ LE PARC</span>

          <h2 className="popular-activities_title">
            Nos activités populaires
          </h2>

          <p className="popular-activities_description">
            Découvrez nos expériences et trouvez votre prochaine aventure.
          </p>
        </div>

        {/* Activities grid */}
        <div className="popular-activities_grid">
          {activities.slice(0, 4).map((activity) => (
            <Card
              key={activity.id}
              image={activity.image}
              title={activity.title}
              description={activity.description}
              price={activity.price}
              badge={activity.badge}
            >
              <Link
                href={`/activites/${activity.id}`}
                className="popular-activities_link"
              >
                Découvrir
              </Link>
            </Card>
          ))}
        </div>

        {/* All activities link */}
        <div className="popular-activities_footer">
          <Link href="/activites" className="popular-activities_all-link">
            Voir toutes les activités
            <span aria-hidden="true">-</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
