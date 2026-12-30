"use client";

import { useState } from "react";
import Link from "next/link";
import { reservations as initialReservations } from "@/lib/data/reservations";
import {
  formatReservationDate,
  getReservationStatusLabel,
} from "@/lib/utils/reservation.utils";
import "./page.css";

export default function ReservationsPage() {
  const [reservations, setReservations] = useState(initialReservations);
  const [selectedReservation, setSelectedReservation] = useState(null);

  // Réservations confirmées ou en liste d'attente
  const upcomingReservations = reservations.filter((reservation) =>
    ["confirmed", "waiting"].includes(reservation.status),
  );

  // Réservations terminées ou annulées
  const pastReservations = reservations.filter((reservation) =>
    ["completed", "cancelled"].includes(reservation.status),
  );

  function handleCancelReservation() {
    if (!selectedReservation) return;

    setReservations((currentReservations) =>
      currentReservations.map((reservation) =>
        reservation.id === selectedReservation.id
          ? { ...reservation, status: "cancelled" }
          : reservation,
      ),
    );

    setSelectedReservation(null);
  }

  function renderReservation(reservation) {
    return (
      <article className="reservation-card" key={reservation.id}>
        <div className="reservation-card_date">
          <span>{formatReservationDate(reservation.startAt)}</span>
        </div>

        <div className="reservation-card_info">
          <h4>{reservation.activityName}</h4>
          <p>
            {reservation.category} · {reservation.participants} participant(s)
          </p>
        </div>

        <div className="reservation-card_details">
          <strong>{reservation.totalPrice} €</strong>

          <span
            className={`reservation-status reservation-status_${reservation.status}`}
          >
            {getReservationStatusLabel(reservation.status)}
          </span>

          {reservation.status === "waiting" && (
            <small>Position : {reservation.queuePosition}</small>
          )}

          {reservation.status === "confirmed" && (
            <button
              type="button"
              className="reservation-card_cancel"
              onClick={() => setSelectedReservation(reservation)}
            >
              Annuler
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="reservations-page">
      <div className="reservations-page_heading">
        <div>
          <h2>Mes réservations</h2>
          <p>Retrouvez et suivez toutes vos expériences Parkeo.</p>
        </div>

        <Link href="/activites" className="reservations-page_action">
          + Réserver une activité
        </Link>
      </div>

      <section className="reservations-section">
        <div className="reservations-section_heading">
          <div>
            <h3>À venir</h3>
            <p>Vos prochaines aventures.</p>
          </div>

          <span className="reservations-section_count">
            {upcomingReservations.length}
          </span>
        </div>

        {upcomingReservations.length > 0 ? (
          <div className="reservations-list">
            {upcomingReservations.map(renderReservation)}
          </div>
        ) : (
          <div className="reservations-empty">
            <p>Vous n&apos;avez aucune réservation à venir.</p>
            <Link href="/activites">Découvrir les activités</Link>
          </div>
        )}
      </section>

      <section className="reservations-section">
        <div className="reservations-section_heading">
          <div>
            <h3>Historique</h3>
            <p>Vos expériences précédentes et réservations annulées.</p>
          </div>

          <span className="reservations-section_count">
            {pastReservations.length}
          </span>
        </div>

        {pastReservations.length > 0 ? (
          <div className="reservations-list">
            {pastReservations.map(renderReservation)}
          </div>
        ) : (
          <div className="reservations-empty">
            <p>Vous n&apos;avez pas encore d&apos;expérience passée.</p>
          </div>
        )}
      </section>

      {selectedReservation && (
        <div
          className="reservation-modal_overlay"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedReservation(null);
            }
          }}
        >
          <section
            className="reservation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-modal_title"
          >
            <h3 id="reservation-modal_title">Confirmer l&apos;annulation</h3>

            <p>
              Voulez-vous vraiment annuler votre réservation pour{" "}
              <strong>{selectedReservation.activityName}</strong> ?
            </p>

            <div className="reservation-modal_actions">
              <button
                type="button"
                className="reservation-modal_back"
                onClick={() => setSelectedReservation(null)}
              >
                Conserver
              </button>

              <button
                type="button"
                className="reservation-modal_confirm"
                onClick={handleCancelReservation}
              >
                Confirmer l&apos;annulation
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
