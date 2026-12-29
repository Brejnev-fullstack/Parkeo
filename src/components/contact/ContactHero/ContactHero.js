import Link from "next/link";

import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero_container">
        <div className="contact-hero_content">
          <span className="contact-hero_eyebrow">
            NOUS SOMMES À VOTRE ÉCOUTE
          </span>

          <h1 className="contact-hero_title">
            Parlons de votre prochaine
            <span> aventure.</span>
          </h1>

          <p className="contact-hero_description">
            Une question sur nos activités, une réservation ou besoin
            d&apos;informations ? Notre équipe est là pour vous accompagner.
          </p>

          <Link href="#contact-form" className="contact-hero_button">
            Envoyer un message
          </Link>
        </div>
      </div>
    </section>
  );
}
