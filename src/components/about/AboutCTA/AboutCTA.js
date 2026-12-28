import Link from "next/link";

import "./AboutCTA.css";

export default function AboutCTA() {
  return (
    <section className="about-cta">
      <div className="about-cta_container">
        <div className="about-cta_content">
          <span className="about-cta_eyebrow">
            PRÊT POUR L&apos;AVENTURE ?
          </span>

          <h2 className="about-cta_title">
            Votre prochaine expérience commence ici.
          </h2>

          <p className="about-cta_description">
            Explorez nos activités, trouvez celle qui vous correspond
            et préparez-vous à vivre de nouveaux moments inoubliables.
          </p>

          <Link
            href="/activites"
            className="about-cta_button"
          >
            Découvrir les activités
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}