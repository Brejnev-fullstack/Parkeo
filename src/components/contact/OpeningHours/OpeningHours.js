import "./OpeningHours.css";

const openingHours = [
  { id: 1, day: "Lundi", hours: "Fermé", closed: true },
  { id: 2, day: "Mardi", hours: "09h00 – 18h00" },
  { id: 3, day: "Mercredi", hours: "09h00 – 18h00" },
  { id: 4, day: "Jeudi", hours: "09h00 – 18h00" },
  { id: 5, day: "Vendredi", hours: "09h00 – 19h00" },
  { id: 6, day: "Samedi", hours: "09h00 – 19h00" },
  { id: 7, day: "Dimanche", hours: "10h00 – 18h00" },
];

export default function OpeningHours() {
  return (
    <section className="opening-hours">
      <div className="opening-hours_container">
        <div className="opening-hours_content">
          <div className="opening-hours_header">
            <span className="opening-hours_eyebrow">
              ORGANISEZ VOTRE VISITE
            </span>

            <h2 className="opening-hours_title">Nos horaires d&apos;accueil</h2>

            <p className="opening-hours_description">
              Consultez nos horaires avant de préparer votre prochaine aventure.
            </p>
          </div>

          <div className="opening-hours_card">
            <div className="opening-hours_card-header">
              <span className="opening-hours_status-dot" aria-hidden="true" />
              <span>Horaires d&apos;accueil</span>
            </div>

            <ul className="opening-hours_list">
              {openingHours.map((item) => (
                <li
                  className={`opening-hours_item ${
                    item.closed ? "opening-hours_item--closed" : ""
                  }`}
                  key={item.id}
                >
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>

            <p className="opening-hours_note">
              Les horaires sont indicatifs et pourront varier selon la saison et
              les conditions d&apos;exploitation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
