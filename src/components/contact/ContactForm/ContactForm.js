"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/lib/validations/contact.schema";
import "./ContactForm.css";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),

    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
      privacyAccepted: false,
    },

    mode: "onBlur",
  });

  async function onSubmit() {
    // Simulation : aucun message n'est réellement envoyé.
    // Les données seront transmises au backend ultérieurement.
    console.log("Formulaire validé.");

    setSubmitted(true);
    reset();
  }

  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-section_container">
        <div className="contact-form-section_header">
          <span className="contact-form-section_eyebrow">ÉCRIVEZ-NOUS</span>

          <h2 className="contact-form-section_title">
            Envoyez-nous un message
          </h2>

          <p className="contact-form-section_description">
            Remplissez le formulaire ci-dessous. Notre équipe pourra vous
            répondre prochainement.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setSubmitted(false)}
          noValidate
        >
          <div className="contact-form_field">
            <label htmlFor="fullName">Nom complet</label>

            <input
              id="fullName"
              type="text"
              placeholder="Votre nom complet"
              autoComplete="name"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              {...register("fullName")}
            />

            {errors.fullName && (
              <p
                className="contact-form_error"
                id="fullName-error"
                role="alert"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="contact-form_field">
            <label htmlFor="email">Adresse email</label>

            <input
              id="email"
              type="email"
              placeholder="exemple@email.com"
              autoComplete="email"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />

            {errors.email && (
              <p className="contact-form_error" id="email-error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="contact-form_field">
            <label htmlFor="subject">Sujet</label>

            <select
              id="subject"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
              {...register("subject")}
            >
              <option value="">Choisissez un sujet</option>
              <option value="reservation">Réservation</option>
              <option value="activities">Activités</option>
              <option value="information">Demande d&apos;information</option>
              <option value="other">Autre</option>
            </select>

            {errors.subject && (
              <p className="contact-form_error" id="subject-error" role="alert">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div className="contact-form_field">
            <label htmlFor="message">Votre message</label>

            <textarea
              id="message"
              rows={6}
              placeholder="Écrivez votre message ici..."
              required
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              {...register("message")}
            />

            {errors.message && (
              <p className="contact-form_error" id="message-error" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="contact-form_privacy">
            <input
              id="privacyAccepted"
              type="checkbox"
              required
              aria-required="true"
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
            <p className="contact-form_error" id="privacy-error" role="alert">
              {errors.privacyAccepted.message}
            </p>
          )}

          {submitted && (
            <p
              className="contact-form_success"
              role="status"
              aria-live="polite"
            >
              Le formulaire a été validé. Aucun message n&apos;a été envoyé :
              l&apos;envoi sera disponible après connexion au backend.
            </p>
          )}

          <button
            type="submit"
            className="contact-form_button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Validation..." : "Envoyer le message"}
          </button>
        </form>
      </div>
    </section>
  );
}
