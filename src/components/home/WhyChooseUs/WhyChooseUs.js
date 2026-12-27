import "./WhyChooseUs.css";

const benefits = [
  {
    id: 1,
    icon: "calendar-check",
    title: "Réservation simple",
    description:
      "Réservez vos activités en quelques clics, sans perdre de temps.",
  },
  {
    id: 2,
    icon: "mountain",
    title: "Expériences inoubliables",
    description:
      "Découvrez des activités adaptées à toutes les envies et à tous les âges.",
  },
  {
    id: 3,
    icon: "shield-check",
    title: "Réservation sécurisée",
    description: "Consultez et gérez vos réservations en toute simplicité.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-choose-us">
      <div className="container">
        <div className="why-choose-us_header">
          <span className="why-choose-us_eyebrow">POURQUOI PARKEO ?</span>

          <h2>Une aventure pensée pour vous</h2>

          <p>
            Profitez d&apos;une expérience simple, agréable et mémorable à chaque
            étape de votre visite.
          </p>
        </div>

        <div className="why-choose-us_grid">
          {benefits.map((benefit) => (
            <article className="why-choose-us_item" key={benefit.id}>
              <div className="why-choose-us_icon">
                {/* Nous ajouterons les icônes à l'étape suivante. */}
                <span aria-hidden="true">✦</span>
              </div>

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
