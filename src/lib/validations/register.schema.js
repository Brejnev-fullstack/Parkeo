import { z } from "zod";

export const registerSchema = z
  .object({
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

    password: z
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
      .regex(/\d/, "Le mot de passe doit contenir au moins un chiffre."),

    confirmPassword: z
      .string()
      .min(1, "Veuillez confirmer votre mot de passe."),

    privacyAccepted: z
      .boolean()
      .refine(
        (accepted) => accepted === true,
        "Vous devez accepter la politique de confidentialité.",
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });
