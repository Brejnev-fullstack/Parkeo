const CANCELLATION_LIMIT_HOURS = 24;
const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

export function isUpcomingReservation(reservation, now = new Date()) {
  const startDate = new Date(reservation.startAt);

  return (
    startDate > now && ["confirmed", "waiting"].includes(reservation.status)
  );
}

export function isPastReservation(reservation, now = new Date()) {
  const startDate = new Date(reservation.startAt);

  return (
    startDate <= now && ["completed", "cancelled"].includes(reservation.status)
  );
}

export function canCancelReservation(reservation, now = new Date()) {
  if (reservation.status !== "confirmed") {
    return false;
  }

  const startDate = new Date(reservation.startAt);
  const cancellationDeadline =
    startDate.getTime() - CANCELLATION_LIMIT_HOURS * MILLISECONDS_PER_HOUR;

  return now.getTime() < cancellationDeadline;
}

export function getHoursUntilActivity(reservation, now = new Date()) {
  const startDate = new Date(reservation.startAt);

  const difference = startDate.getTime() - now.getTime();

  return Math.max(0, Math.floor(difference / MILLISECONDS_PER_HOUR));
}

export function formatReservationDate(dateString) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function getReservationStatusLabel(status) {
  const labels = {
    confirmed: "Confirmée",
    waiting: "En liste d'attente",
    completed: "Terminée",
    cancelled: "Annulée",
  };

  return labels[status] || "Statut inconnu";
}
