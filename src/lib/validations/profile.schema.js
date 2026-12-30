import { z } from "zod";

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre prénom.")
    .max(50, "Le prénom ne doit pas dépasser 50 caractères."),

  lastName: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre nom.")
    .max(50, "Le nom ne doit pas dépasser 50 caractères."),

  email: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre adresse email.")
    .email("Veuillez saisir une adresse email valide.")
    .max(254, "L'adresse email est trop longue.")
    .transform((email) => email.toLowerCase()),
});
