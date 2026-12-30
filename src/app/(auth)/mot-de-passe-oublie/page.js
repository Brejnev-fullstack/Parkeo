import Link from "next/link";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm/ForgotPasswordForm";
import "./page.css";

export default function ForgotPasswordPage() {
  return (
    <main className="auth-page">
      <div className="auth-page_container">
        <Link href="/" className="auth-page_back">
          <span aria-hidden="true">←</span>
          Retour à l’espace public
        </Link>

        <header className="auth-page_header">
          <p className="auth-page_eyebrow">Récupération du compte</p>

          <h1>Mot de passe oublié ?</h1>

          <p>
            Renseignez l&apos;adresse email associée à votre compte pour
            demander la réinitialisation de votre mot de passe.
          </p>
        </header>

        <ForgotPasswordForm />

        <p className="auth-page_footer">
          Vous vous souvenez de votre mot de passe ?{" "}
          <Link href="/connexion">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}
