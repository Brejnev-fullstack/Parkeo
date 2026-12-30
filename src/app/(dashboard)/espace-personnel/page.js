import Link from "next/link";
import "./page.css";

const dashboardStats = [
  {
    label: "Réservations à venir",
    value: "02",
    description: "Vos prochaines aventures",
    icon: "▣",
  },
  {
    label: "Réservations passées",
    value: "08",
    description: "Vos expériences terminées",
    icon: "✓",
  },
  {
    label: "Avis publiés",
    value: "05",
    description: "Vos expériences partagées",
    icon: "☆",
  },
];

const upcomingReservations = [
  {
    id: 1,
    activity: "Accrobranche en forêt",
    category: "Aventure",
    date: "15 janvier 2027",
    time: "10:00",
    participants: 2,
    status: "Confirmée",
  },
  {
    id: 2,
    activity: "Parcours tyrolienne",
    category: "Sensations",
    date: "22 janvier 2027",
    time: "14:30",
    participants: 1,
    status: "Confirmée",
  },
];

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-welcome_label">BIENVENUE SUR PARKEO</p>

          <h2>Prêt pour votre prochaine aventure ?</h2>

          <p>
            Retrouvez vos réservations et découvrez de nouvelles expériences à
            vivre.
          </p>

          <Link href="/activites" className="dashboard-welcome_button">
            Découvrir les activités
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="dashboard-welcome_decoration" aria-hidden="true">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
        </div>
      </section>

      <section className="dashboard-stats">
        <div className="dashboard-section_heading">
          <div>
            <h2>Vue d&apos;ensemble</h2>
            <p>Un aperçu de votre activité sur Parkeo.</p>
          </div>
        </div>

        <div className="dashboard-stats_grid">
          {dashboardStats.map((stat) => (
            <article className="dashboard-stat_card" key={stat.label}>
              <div className="dashboard-stat_top">
                <span>{stat.label}</span>
                <span className="dashboard-stat_icon" aria-hidden="true">
                  {stat.icon}
                </span>
              </div>

              <strong>{stat.value}</strong>
              <p>{stat.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard-reservations">
        <div className="dashboard-section_heading">
          <div>
            <h2>Mes prochaines réservations</h2>
            <p>Préparez vos prochaines expériences.</p>
          </div>

          <Link href="/reservations" className="dashboard-section_link">
            Tout voir →
          </Link>
        </div>

        <div className="dashboard-reservations_list">
          {upcomingReservations.map((reservation) => (
            <article
              className="dashboard-reservation_card"
              key={reservation.id}
            >
              <div className="dashboard-reservation_date">
                <span>{reservation.date}</span>
                <strong>{reservation.time}</strong>
              </div>

              <div className="dashboard-reservation_info">
                <h3>{reservation.activity}</h3>
                <p>
                  {reservation.category} · {reservation.participants}{" "}
                  participant(s)
                </p>
              </div>

              <span className="dashboard-reservation_status">
                {reservation.status}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
