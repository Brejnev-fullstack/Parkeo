import Image from "next/image";
import Link from "next/link";

import "./ActivityDetail.css";

export default function ActivityDetail({ activity }) {
  return (
    <section className="activity-detail">
      <div className="activity-detail_breadcrumb">
        <Link href="/">Accueil</Link>
        <span>/</span>
        <Link href="/activites">Activités</Link>
        <span>/</span>
        <span aria-current="page">{activity.title}</span>
      </div>

      <div className="activity-detail_content">
        <div className="activity-detail_image-wrapper">
          <Image
            src={activity.image}
            alt={activity.title}
            width={900}
            height={600}
            className="activity-detail_image"
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          {activity.badge && (
            <span className="activity-detail_badge">{activity.badge}</span>
          )}
        </div>

        <div className="activity-detail_information">
          <span className="activity-detail_category">{activity.category}</span>

          <h1 className="activity-detail_title">{activity.title}</h1>

          <p className="activity-detail_description">
            {activity.longDescription}
          </p>

          <div className="activity-detail_price">
            <strong>{activity.price} €</strong>
            <span> / personne</span>
          </div>

          <Link href="/activites" className="activity-detail_back-link">
            Retour au catalogue
          </Link>
        </div>
      </div>

      <div className="activity-detail_practical">
        <h2>Informations pratiques</h2>

        <div className="activity-detail_practical-grid">
          <article>
            <h3>Durée</h3>
            <p>{activity.duration} minutes</p>
          </article>

          <article>
            <h3>Âge minimum</h3>
            <p>{activity.minimumAge} ans</p>
          </article>

          <article>
            <h3>Difficulté</h3>
            <p>{activity.difficulty}</p>
          </article>
        </div>
      </div>

      <div className="activity-detail_equipment">
        <h2>Équipement nécessaire</h2>

        <ul>
          {activity.equipment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="activity-detail_reservation">
        <h2>Prêt pour l&apos;aventure ?</h2>
        <p>La réservation en ligne sera bientôt disponible sur Parkeo.</p>

        <button type="button" disabled>
          Réservation bientôt disponible
        </button>
      </div>
    </section>
  );
}
