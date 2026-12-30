"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

import { reviewSchema } from "@/lib/validations/review.schema";
import { reservations as initialReservations } from "@/lib/data/reservations";

import {
  canCancelReservation,
  formatReservationDate,
  getReservationStatusLabel,
} from "@/lib/utils/reservation.utils";

import "./page.css";

export default function ReservationsPage() {
  const [reservations, setReservations] = useState(initialReservations);
  const [selectedReservation, setSelectedReservation] = useState(null);

  const [selectedReviewReservation, setSelectedReviewReservation] =
    useState(null);

  const [reviews, setReviews] = useState([]);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState("");

  const [cancellationNoticeId, setCancellationNoticeId] = useState(null);

  // Configuration du formulaire d'avis
  const reviewForm = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      comment: "",
    },
  });

  // Observer la note sélectionnée
  const selectedRating = useWatch({
    control: reviewForm.control,
    name: "rating",
  });

  // Réservations confirmées ou en liste d'attente
  const upcomingReservations = reservations.filter((reservation) =>
    ["confirmed", "waiting"].includes(reservation.status),
  );

  // Réservations terminées ou annulées
  const pastReservations = reservations.filter((reservation) =>
    ["completed", "cancelled"].includes(reservation.status),
  );

  // Ouvrir la confirmation d'annulation
  function handleOpenCancellation(reservation) {
    if (
      reservation.status === "confirmed" &&
      !canCancelReservation(reservation, new Date())
    ) {
      setCancellationNoticeId(reservation.id);
      return;
    }

    setCancellationNoticeId(null);
    setSelectedReservation(reservation);
  }

  // Annuler une réservation ou quitter une liste d'attente
  function handleCancelReservation() {
    if (!selectedReservation) return;

    // Vérifier une nouvelle fois la limite des 24 heures
    if (
      selectedReservation.status === "confirmed" &&
      !canCancelReservation(selectedReservation, new Date())
    ) {
      setCancellationNoticeId(selectedReservation.id);
      setSelectedReservation(null);
      return;
    }

    setReservations((currentReservations) =>
      currentReservations.map((reservation) =>
        reservation.id === selectedReservation.id
          ? { ...reservation, status: "cancelled" }
          : reservation,
      ),
    );

    setSelectedReservation(null);
    setCancellationNoticeId(null);
  }

  // Ouvrir le formulaire d'avis
  function handleOpenReview(reservation) {
    setSelectedReviewReservation(reservation);
    setReviewSuccessMessage("");

    reviewForm.reset({
      rating: 0,
      comment: "",
    });
  }

  // Publier un avis
  function handleSubmitReview(data) {
    if (!selectedReviewReservation) return;

    const alreadyReviewed = reviews.some(
      (review) => review.reservationId === selectedReviewReservation.id,
    );

    if (alreadyReviewed) return;

    setReviews((currentReviews) => [
      ...currentReviews,
      {
        id: `REVIEW-${Date.now()}`,
        reservationId: selectedReviewReservation.id,
        activityName: selectedReviewReservation.activityName,
        rating: data.rating,
        comment: data.comment,
      },
    ]);

    setSelectedReviewReservation(null);

    setReviewSuccessMessage("Merci ! Votre avis a été publié avec succès.");

    reviewForm.reset();
  }

  // Affichage d'une réservation
  function renderReservation(reservation) {
    const alreadyReviewed = reviews.some(
      (review) => review.reservationId === reservation.id,
    );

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
            <>
              <small>Position : {reservation.queuePosition}</small>

              <button
                type="button"
                className="reservation-card_leave-waitlist"
                onClick={() => handleOpenCancellation(reservation)}
              >
                Quitter la liste
              </button>
            </>
          )}

          {reservation.status === "confirmed" &&
            cancellationNoticeId !== reservation.id && (
              <button
                type="button"
                className="reservation-card_cancel"
                onClick={() => handleOpenCancellation(reservation)}
              >
                Annuler
              </button>
            )}

          {reservation.status === "confirmed" &&
            cancellationNoticeId === reservation.id && (
              <p className="reservation-card_cancellation-notice" role="status">
                Annulation impossible : moins de 24 heures avant le début de
                l&apos;activité.
              </p>
            )}

          {reservation.status === "completed" && !alreadyReviewed && (
            <button
              type="button"
              className="reservation-card_review"
              onClick={() => handleOpenReview(reservation)}
            >
              Donner un avis
            </button>
          )}

          {reservation.status === "completed" && alreadyReviewed && (
            <span className="reservation-card_reviewed">Avis publié</span>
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

      {/* Message de confirmation */}
      {reviewSuccessMessage && (
        <p className="reservation-review_success" role="status">
          {reviewSuccessMessage}
        </p>
      )}

      {/* Réservations à venir */}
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

      {/* Historique des réservations */}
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

      {/* Modal d'annulation ou de sortie de liste d'attente */}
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
            <h3 id="reservation-modal_title">
              {selectedReservation.status === "waiting"
                ? "Quitter la liste d'attente"
                : "Confirmer l'annulation"}
            </h3>

            <p>
              {selectedReservation.status === "waiting"
                ? "Voulez-vous vraiment quitter la liste d'attente pour"
                : "Voulez-vous vraiment annuler votre réservation pour"}{" "}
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
                {selectedReservation.status === "waiting"
                  ? "Quitter la liste"
                  : "Confirmer l'annulation"}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Modal de publication d'avis */}
      {selectedReviewReservation && (
        <div
          className="reservation-modal_overlay"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedReviewReservation(null);
            }
          }}
        >
          <section
            className="reservation-review_modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-review_title"
          >
            <h3 id="reservation-review_title">Donner votre avis</h3>

            <p className="reservation-review_activity">
              {selectedReviewReservation.activityName}
            </p>

            <form
              onSubmit={reviewForm.handleSubmit(handleSubmitReview)}
              noValidate
            >
              <fieldset className="reservation-review_rating">
                <legend>Votre note</legend>

                <div className="reservation-review_stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Attribuer ${star} étoile${star > 1 ? "s" : ""}`}
                      aria-pressed={selectedRating === star}
                      className={
                        selectedRating >= star
                          ? "reservation-review_star reservation-review_star-active"
                          : "reservation-review_star"
                      }
                      onClick={() =>
                        reviewForm.setValue("rating", star, {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                    >
                      ★
                    </button>
                  ))}
                </div>

                {reviewForm.formState.errors.rating && (
                  <p className="reservation-review_error" role="alert">
                    {reviewForm.formState.errors.rating.message}
                  </p>
                )}
              </fieldset>

              <div className="reservation-review_field">
                <label htmlFor="review-comment">Votre commentaire</label>

                <textarea
                  id="review-comment"
                  rows={5}
                  maxLength={1000}
                  placeholder="Racontez votre expérience..."
                  {...reviewForm.register("comment")}
                  aria-invalid={Boolean(reviewForm.formState.errors.comment)}
                  aria-describedby={
                    reviewForm.formState.errors.comment
                      ? "review-comment-error"
                      : undefined
                  }
                />

                {reviewForm.formState.errors.comment && (
                  <p
                    id="review-comment-error"
                    className="reservation-review_error"
                    role="alert"
                  >
                    {reviewForm.formState.errors.comment.message}
                  </p>
                )}
              </div>

              <div className="reservation-review_actions">
                <button
                  type="button"
                  className="reservation-modal_back"
                  onClick={() => setSelectedReviewReservation(null)}
                >
                  Annuler
                </button>

                <button type="submit" className="reservation-review_submit">
                  Publier mon avis
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
