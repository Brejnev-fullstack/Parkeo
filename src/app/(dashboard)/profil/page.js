"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@/lib/validations/profile.schema";
import { changePasswordSchema } from "@/lib/validations/change-password.schema";
import "./page.css";

const initialUser = {
  firstName: "Jean",
  lastName: "Dupont",
  email: "jean.dupont@example.com",
  createdAt: "Décembre 2026",
};

const INITIAL_PASSWORD = "Parkeo2027";

export default function ProfilePage() {
  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [currentPassword, setCurrentPassword] = useState(INITIAL_PASSWORD);

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    },
  });

  const passwordForm = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  function handleEdit() {
    profileForm.reset({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });

    setSuccessMessage("");
    setIsEditing(true);
  }

  function handleCancel() {
    profileForm.reset({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });

    setIsEditing(false);
    setSuccessMessage("");
  }

  function handleSaveProfile(data) {
    setUser((previousUser) => ({
      ...previousUser,
      ...data,
    }));

    setIsEditing(false);
    setSuccessMessage("Votre profil a été mis à jour avec succès.");
  }

  function handleChangePassword(data) {
    setPasswordMessage("");

    if (data.currentPassword !== currentPassword) {
      passwordForm.setError("currentPassword", {
        type: "manual",
        message: "Votre mot de passe actuel est incorrect.",
      });
      return;
    }

    setCurrentPassword(data.newPassword);

    passwordForm.reset();

    setPasswordMessage("Votre mot de passe a été modifié avec succès.");
  }

  return (
    <div className="profile-page">
      <div className="profile-page_heading">
        <div>
          <h2>Mon profil</h2>
          <p>Consultez et gérez vos informations personnelles.</p>
        </div>
      </div>

      <section className="profile-card">
        <div className="profile-card_header">
          <div className="profile-card_avatar" aria-hidden="true">
            {user.firstName.charAt(0)}
            {user.lastName.charAt(0)}
          </div>

          <div>
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>Membre Parkeo depuis {user.createdAt}</p>
          </div>
        </div>

        <div className="profile-card_divider" />

        <div className="profile-card_section">
          <div className="profile-card_section-heading">
            <h3>Informations personnelles</h3>

            {!isEditing && (
              <button
                type="button"
                className="profile-card_edit"
                onClick={handleEdit}
              >
                Modifier mon profil
              </button>
            )}
          </div>

          {successMessage && (
            <p className="profile-card_success" role="status">
              {successMessage}
            </p>
          )}

          {isEditing ? (
            <form
              className="profile-form"
              onSubmit={profileForm.handleSubmit(handleSaveProfile)}
              noValidate
            >
              <div className="profile-form_grid">
                <div className="profile-form_field">
                  <label htmlFor="firstName">Prénom</label>
                  <input
                    id="firstName"
                    autoComplete="given-name"
                    aria-invalid={Boolean(
                      profileForm.formState.errors.firstName,
                    )}
                    {...profileForm.register("firstName")}
                  />
                  {profileForm.formState.errors.firstName && (
                    <p className="profile-form_error">
                      {profileForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="profile-form_field">
                  <label htmlFor="lastName">Nom</label>
                  <input
                    id="lastName"
                    autoComplete="family-name"
                    aria-invalid={Boolean(
                      profileForm.formState.errors.lastName,
                    )}
                    {...profileForm.register("lastName")}
                  />
                  {profileForm.formState.errors.lastName && (
                    <p className="profile-form_error">
                      {profileForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>

                <div className="profile-form_field profile-form_field-full">
                  <label htmlFor="email">Adresse email</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(profileForm.formState.errors.email)}
                    {...profileForm.register("email")}
                  />
                  {profileForm.formState.errors.email && (
                    <p className="profile-form_error">
                      {profileForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="profile-form_actions">
                <button
                  type="button"
                  className="profile-form_cancel"
                  onClick={handleCancel}
                >
                  Annuler
                </button>

                <button type="submit" className="profile-form_submit">
                  Enregistrer
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-card_grid">
              <div className="profile-card_field">
                <span>Prénom</span>
                <strong>{user.firstName}</strong>
              </div>

              <div className="profile-card_field">
                <span>Nom</span>
                <strong>{user.lastName}</strong>
              </div>

              <div className="profile-card_field">
                <span>Adresse email</span>
                <strong>{user.email}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="profile-card_notice">
          <span aria-hidden="true">ⓘ</span>
          Les modifications sont actuellement simulées dans votre navigateur.
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-card_section">
          <div className="profile-card_section-heading">
            <h3>Sécurité du compte</h3>
          </div>

          <p className="profile-security_description">
            Modifiez régulièrement votre mot de passe pour protéger votre
            compte.
          </p>

          {passwordMessage && (
            <p className="profile-card_success" role="status">
              {passwordMessage}
            </p>
          )}

          <form
            className="profile-form"
            onSubmit={passwordForm.handleSubmit(handleChangePassword)}
            noValidate
          >
            <div className="profile-form_grid">
              <div className="profile-form_field profile-form_field-full">
                <label htmlFor="currentPassword">Mot de passe actuel</label>
                <input
                  id="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(
                    passwordForm.formState.errors.currentPassword,
                  )}
                  {...passwordForm.register("currentPassword")}
                />
                {passwordForm.formState.errors.currentPassword && (
                  <p className="profile-form_error">
                    {passwordForm.formState.errors.currentPassword.message}
                  </p>
                )}
              </div>

              <div className="profile-form_field">
                <label htmlFor="newPassword">Nouveau mot de passe</label>
                <input
                  id="newPassword"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={Boolean(
                    passwordForm.formState.errors.newPassword,
                  )}
                  {...passwordForm.register("newPassword")}
                />
                {passwordForm.formState.errors.newPassword && (
                  <p className="profile-form_error">
                    {passwordForm.formState.errors.newPassword.message}
                  </p>
                )}
              </div>

              <div className="profile-form_field">
                <label htmlFor="confirmPassword">
                  Confirmer le nouveau mot de passe
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  aria-invalid={Boolean(
                    passwordForm.formState.errors.confirmPassword,
                  )}
                  {...passwordForm.register("confirmPassword")}
                />
                {passwordForm.formState.errors.confirmPassword && (
                  <p className="profile-form_error">
                    {passwordForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <div className="profile-form_actions">
              <button
                type="button"
                className="profile-form_cancel"
                onClick={() => {
                  passwordForm.reset();
                  setPasswordMessage("");
                }}
              >
                Effacer
              </button>

              <button type="submit" className="profile-form_submit">
                Changer mon mot de passe
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
