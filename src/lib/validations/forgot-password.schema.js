import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Veuillez saisir votre adresse email.")
    .email("Veuillez saisir une adresse email valide.")
    .max(254, "L'adresse email est trop longue.")
    .transform((email) => email.toLowerCase()),
});
