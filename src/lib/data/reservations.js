
export const reservations = [
  {
    id: "RES-2027-001",
    activityName: "Accrobranche en forêt",
    category: "Aventure",
    startAt: "2027-01-15T10:00:00+01:00",
    participants: 2,
    totalPrice: 70,
    status: "confirmed",
  },
  {
    id: "RES-2027-002",
    activityName: "Parcours tyrolienne",
    category: "Sensations",
    startAt: "2027-01-22T14:30:00+01:00",
    participants: 1,
    totalPrice: 35,
    status: "waiting",
    queuePosition: 2,
  },
  {
    id: "RES-2026-003",
    activityName: "Escalade en salle",
    category: "Sport",
    startAt: "2026-12-10T11:00:00+01:00",
    participants: 2,
    totalPrice: 50,
    status: "completed",
  },
  {
    id: "RES-2026-004",
    activityName: "Randonnée découverte",
    category: "Nature",
    startAt: "2026-12-05T09:00:00+01:00",
    participants: 1,
    totalPrice: 25,
    status: "cancelled",
  },
];

export const reservationStatusLabels = {
  confirmed: "Confirmée",
  waiting: "En liste d'attente",
  completed: "Terminée",
  cancelled: "Annulée",
};
