import { z } from "zod";
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre nom.")
    .max(100, "Le nom ne doit pas dépasser 100 caractères."),

  email: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre adresse email.")
    .email("Veuillez saisir une adresse email valide.")
    .max(254, "L'adresse email est trop longue."),

  subject: z.enum(["reservation", "activities", "information", "other"], {
    error: "Veuillez choisir un sujet.",
  }),

  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères.")
    .max(2000, "Votre message ne doit pas dépasser 2000 caractères."),

  privacyAccepted: z
    .boolean()
    .refine(
      (accepted) => accepted === true,
      "Vous devez accepter la politique de confidentialité.",
    ),
});
