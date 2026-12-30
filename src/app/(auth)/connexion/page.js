import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm/LoginForm";
import "./page.css";

export default function ConnexionPage() {
  return (
    <main className="auth-page">
      <div className="auth-page_container">
        <Link href="/" className="auth-page_back">
          <span aria-hidden="true">←</span>
          Retour à l’espace public
        </Link>

        <header className="auth-page_header">
          <p className="auth-page_eyebrow">Ravi de vous retrouver</p>

          <h1>Connexion</h1>

          <p>
            Connectez-vous pour retrouver vos activités et gérer vos
            réservations.
          </p>
        </header>

        <LoginForm />

        <p className="auth-page_footer">
          Vous n&apos;avez pas encore de compte ?{" "}
          <Link href="/inscription">Créer un compte</Link>
        </p>
      </div>
    </main>
  );
}
