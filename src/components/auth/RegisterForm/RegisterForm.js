"use client";


import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/validations/register.schema";
import "./RegisterForm.css";

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      privacyAccepted: false,
    },
    mode: "onBlur",
  });

  async function onSubmit(data) {
    // Simulation temporaire : aucune inscription réelle.
    console.log("Inscription validée :", {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
    });

    setSubmitted(true);
    reset();
  }

  return (
    <form
      className="register-form"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSubmitted(false)}
      noValidate
    >
      <div className="register-form_field">
        <label htmlFor="firstName">Prénom</label>
        <input
          id="firstName"
          type="text"
          autoComplete="given-name"
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={errors.firstName ? "firstName-error" : undefined}
          {...register("firstName")}
        />
        {errors.firstName && (
          <p id="firstName-error" className="register-form_error" role="alert">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div className="register-form_field">
        <label htmlFor="lastName">Nom</label>
        <input
          id="lastName"
          type="text"
          autoComplete="family-name"
          aria-invalid={Boolean(errors.lastName)}
          aria-describedby={errors.lastName ? "lastName-error" : undefined}
          {...register("lastName")}
        />
        {errors.lastName && (
          <p id="lastName-error" className="register-form_error" role="alert">
            {errors.lastName.message}
          </p>
        )}
      </div>

      <div className="register-form_field">
        <label htmlFor="email">Adresse email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="register-form_error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="register-form_field">
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? "password-error" : "password-hint"
          }
          {...register("password")}
        />
        <p id="password-hint" className="register-form_hint">
          8 caractères minimum et au moins un chiffre.
        </p>
        {errors.password && (
          <p id="password-error" className="register-form_error" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="register-form_field">
        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword ? "confirmPassword-error" : undefined
          }
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p
            id="confirmPassword-error"
            className="register-form_error"
            role="alert"
          >
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div className="register-form_privacy">
        <input
          id="privacyAccepted"
          type="checkbox"
          aria-invalid={Boolean(errors.privacyAccepted)}
          aria-describedby={
            errors.privacyAccepted ? "privacy-error" : undefined
          }
          {...register("privacyAccepted")}
        />
        <label htmlFor="privacyAccepted">
          J&apos;accepte la politique de confidentialité.
        </label>
      </div>

      {errors.privacyAccepted && (
        <p id="privacy-error" className="register-form_error" role="alert">
          {errors.privacyAccepted.message}
        </p>
      )}

      {submitted && (
        <p className="register-form_success" role="status">
          Formulaire validé. Aucune inscription réelle n&apos;a encore été effectuée.
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Validation..." : "Créer mon compte"}
      </button>
    </form>
  );
}
