import "./OurValues.css";

const values = [
  {
    id: 1,
    icon: "⚡",
    title: "Aventure",
    description:
      "Encourager la découverte, relever de nouveaux défis et vivre des sensations uniques.",
  },
  {
    id: 2,
    icon: "🤝",
    title: "Partage",
    description:
      "Créer des occasions de se retrouver, de s'amuser et de construire des souvenirs ensemble.",
  },
  {
    id: 3,
    icon: "🌿",
    title: "Accessibilité",
    description:
      "Imaginer des expériences variées pour répondre aux envies et aux profils de chacun.",
  },
  {
    id: 4,
    icon: "🛡️",
    title: "Sécurité",
    description:
      "Faire du bien-être et de la tranquillité des participants une priorité.",
  },
];

export default function OurValues() {
  return (
    <section className="our-values">
      <div className="our-values_container">
        <div className="our-values_header">
          <span className="our-values_eyebrow">CE QUI NOUS ANIME</span>

          <h2 className="our-values_title">
            Les valeurs qui nous rassemblent
          </h2>

          <p className="our-values_description">
            Chaque expérience Parkeo repose sur des valeurs essentielles qui
            guident notre vision de l&apos;aventure.
          </p>
        </div>

        <div className="our-values_grid">
          {values.map((value) => (
            <article className="our-values__card" key={value.id}>
              <span className="our-values_icon" aria-hidden="true">
                {value.icon}
              </span>

              <h3 className="our-values_card-title">{value.title}</h3>

              <p className="our-values_card-description">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
