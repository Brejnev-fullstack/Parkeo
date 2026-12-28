import Image from "next/image";
import Link from "next/link";
import "./ActivityCard.css";

export default function ActivityCard({ activity }) {
  const { id, title, description, image, price, category, duration, badge } =
    activity;

  return (
    <article className="activity-card">
      <Link
        href={`/activites/${id}`}
        className="activity-card_link"
        aria-label={`Découvrir l'activité ${title}`}
      >
        <div className="activity-card_image-wrapper">
          <Image
            src={image}
            alt={title}
            width={400}
            height={280}
            className="activity-card_image"
            sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
          />
        </div>

        <div className="activity-card_content">
          <div className="activity-card_meta">
            <span className="activity-card_category">{category}</span>

            <span className="activity-card_duration">{duration} min</span>
          </div>

          <h3 className="activity-card_title">{title}</h3>

          <p className="activity-card_description">{description}</p>

          <div className="activity-card_footer">
            <span className="activity-card_price">
              {price} €
              <span className="activity-card_price-unit"> / personne</span>
            </span>

            {badge && <span className="activity-card_badge">{badge}</span>}
          </div>
        </div>
      </Link>
    </article>
  );
}
