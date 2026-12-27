import Image from "next/image";
import Link from "next/link";

import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero_container container">
        {/* Contenu textuel */}
        <div className="hero_content">
          <span className="hero_eyebrow">VOTRE PROCHAINE AVENTURE</span>

          <h1 className="hero_title">
            L&apos;aventure commence <span>ici.</span>
          </h1>

          <p className="hero_description">
            Découvrez des activités exceptionnelles, partagez des moments
            inoubliables et réservez facilement votre prochaine expérience.
          </p>

          <div className="hero_actions">
            <Link
              href="/activites"
              className="hero_button hero_button--primary"
            >
              Découvrir les activités
            </Link>

            <Link
              href="/a-propos"
              className="hero_button hero_button--secondary"
            >
              En savoir plus
            </Link>
          </div>
        </div>

        {/* Image principale */}
        <div className="hero_image-wrapper">
          <Image
            src="/images/hero-parkeo.jpg"
            alt="Parcours d'aventure en pleine nature"
            width={900}
            height={700}
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className="hero_image"
          />
        </div>
      </div>
    </section>
  );
}
