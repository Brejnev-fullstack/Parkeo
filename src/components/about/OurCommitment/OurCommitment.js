import "./OurCommitment.css";

const commitments = [
  {
    id: 1,
    number: "01",
    title: "Qualité de l'expérience",
    description:
      "Nous souhaitons proposer des activités bien pensées, agréables et adaptées aux attentes de nos visiteurs.",
  },
  {
    id: 2,
    number: "02",
    title: "Sécurité avant tout",
    description:
      "Le respect des consignes et l'attention portée aux participants sont essentiels à chaque expérience.",
  },
  {
    id: 3,
    number: "03",
    title: "Respect de la nature",
    description:
      "Nous encourageons une pratique responsable des loisirs et le respect des espaces naturels.",
  },
  {
    id: 4,
    number: "04",
    title: "Accueil pour tous",
    description:
      "Nous souhaitons rendre la découverte et le plaisir accessibles à des publics aux envies variées.",
  },
];

export default function OurCommitment() {
  return (
    <section className="our-commitment">
      <div className="our-commitment_container">
        <div className="our-commitment_header">
          <span className="our-commitment_eyebrow">
            NOS ENGAGEMENTS
          </span>

          <h2 className="our-commitment_title">
            Une aventure qui a du sens
          </h2>

          <p className="our-commitment_description">
            Nous voulons faire de chaque visite une expérience
            agréable, responsable et accessible.
          </p>
        </div>

        <div className="our-commitment_list">
          {commitments.map((commitment) => (
            <article
              className="our-commitment_item"
              key={commitment.id}
            >
              <span className="our-commitment_number">
                {commitment.number}
              </span>

              <div className="our-commitment_content">
                <h3 className="our-commitment_item-title">
                  {commitment.title}
                </h3>

                <p className="our-commitment_item-description">
                  {commitment.description}
                </p>
              </div>

              <span
                className="our-commitment_arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}