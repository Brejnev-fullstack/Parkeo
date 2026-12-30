"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/lib/validations/forgot-password.schema";
import "./ForgotPasswordForm.css";

export default function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onBlur",
  });

  async function onSubmit() {
    // Simulation temporaire : aucun email n'est envoyé.
    setSubmitted(true);
    reset();
  }

  return (
    <form
      className="forgot-password-form"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSubmitted(false)}
      noValidate
    >
      <div className="forgot-password-form_field">
        <label htmlFor="email">Adresse email</label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="exemple@email.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />

        {errors.email && (
          <p
            id="email-error"
            className="forgot-password-form_error"
            role="alert"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      {submitted && (
        <p className="forgot-password-form_success" role="status">
          Votre demande a été validée. L&apos;envoi d&apos;un email sera disponible après
          l&apos;intégration du backend.
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Validation..." : "Réinitialiser mon mot de passe"}
      </button>
    </form>
  );
}
