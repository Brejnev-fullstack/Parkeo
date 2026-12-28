
import Image from "next/image";
import Link from "next/link";

import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero_container">
        <div className="about-hero_content">
          <span className="about-hero_eyebrow">
            BIENVENUE CHEZ PARKEO
          </span>

          <h1 className="about-hero_title">
            Bien plus qu&apos;un parc,
            <span> une expérience à vivre.</span>
          </h1>

          <p className="about-hero_description">
            Chez Parkeo, nous croyons que les plus beaux souvenirs
            se créent en partageant des expériences uniques.
            Découvrez un univers dédié à l&apos;aventure, aux loisirs
            et aux moments inoubliables.
          </p>

          <Link
            href="/activites"
            className="about-hero_button"
          >
            Découvrir nos activités
          </Link>
        </div>

        <div className="about-hero_image-wrapper">
          <Image
            src="/images/about-park.jpg"
            alt="Vue immersive d'un parc de loisirs en pleine nature"
            width={900}
            height={700}
            className="about-hero_image"
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
