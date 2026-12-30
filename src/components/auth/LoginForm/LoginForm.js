"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations/login.schema";
import "./LoginForm.css";

export default function LoginForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onBlur",
  });

  async function onSubmit(data) {
    // Simulation temporaire : aucune connexion réelle.
    setSubmitted(true);

    reset({
      email: data.email,
      password: "",
      rememberMe: data.rememberMe,
    });
  }

  return (
    <form
      className="login-form"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setSubmitted(false)}
      noValidate
    >
      <div className="login-form_field">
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
          <p id="email-error" className="login-form_error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="login-form_field">
        <label htmlFor="password">Mot de passe</label>

        <input
          id="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />

        {errors.password && (
          <p id="password-error" className="login-form_error" role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="login-form_options">
        <label className="login-form_remember">
          <input type="checkbox" {...register("rememberMe")} />
          <span>Se souvenir de moi</span>
        </label>

        <Link href="/mot-de-passe-oublie">Mot de passe oublié ?</Link>
      </div>

      {submitted && (
        <p className="login-form_success" role="status">
          Formulaire validé. Aucune connexion réelle n&apos;a encore été
          effectuée.
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
