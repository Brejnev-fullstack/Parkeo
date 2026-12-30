import { z } from "zod";

export const reviewSchema = z.object({
  rating: z
    .number()
    .int("Veuillez sélectionner une note.")
    .min(1, "Veuillez attribuer au moins une étoile.")
    .max(5, "La note ne peut pas dépasser 5 étoiles."),

  comment: z
    .string()
    .trim()
    .min(10, "Votre commentaire doit contenir au moins 10 caractères.")
    .max(1000, "Votre commentaire ne doit pas dépasser 1000 caractères."),
});