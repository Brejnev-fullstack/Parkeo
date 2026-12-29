import "./ContactInfo.css";

const contactDetails = [
  {
    id: 1,
    icon: "⌖",
    title: "Notre adresse",
    value: "Adresse du parc à définir",
    description: "Retrouvez-nous directement au parc.",
  },
  {
    id: 2,
    icon: "☎",
    title: "Téléphone",
    value: "Numéro à définir",
    description: "Pour toute question, contactez notre équipe.",
  },
  {
    id: 3,
    icon: "✉",
    title: "Adresse email",
    value: "Email à définir",
    description: "Écrivez-nous, nous vous répondrons.",
  },
];

export default function ContactInfo() {
  return (
    <section className="contact-info">
      <div className="contact-info_container">
        <div className="contact-info_header">
          <span className="contact-info_eyebrow">NOS COORDONNÉES</span>

          <h2 className="contact-info_title">Comment nous joindre ?</h2>

          <p className="contact-info_description">
            Retrouvez les informations nécessaires pour entrer en contact avec
            notre équipe.
          </p>
        </div>

        <div className="contact-info_grid">
          {contactDetails.map((detail) => (
            <article className="contact-info_card" key={detail.id}>
              <span className="contact-info_icon" aria-hidden="true">
                {detail.icon}
              </span>

              <h3 className="contact-info_card-title">{detail.title}</h3>
              <p className="contact-info_value">{detail.value}</p>
              <p className="contact-info_card-description">
                {detail.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
