import Link from "next/link";
import RegisterForm from "@/components/auth/RegisterForm/RegisterForm";
import "./page.css";

export default function InscriptionPage() {
  return (
    <main className="auth-page">
      <div className="auth-page_container">
        <Link href="/" className="auth-page_back">
          <span aria-hidden="true">←</span>
          Retour à l’espace public
        </Link>

        <header className="auth-page_header">
          <p className="auth-page_eyebrow">Bienvenue chez Parkeo</p>
          <h1>Créer un compte</h1>
          <p>
            Rejoignez-nous pour découvrir et réserver vos prochaines activités.
          </p>
        </header>

        <RegisterForm />

        <p className="auth-page_footer">
          Vous avez déjà un compte ?{" "}
          <Link href="/connexion">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}