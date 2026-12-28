import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found_content">
        <span className="not-found_code">404</span>
        <h1>Oups ! Cette aventure n&apos;existe pas.</h1>
        <p>
          La page que vous recherchez est introuvable. Elle a peut-être été
          déplacée ou n&apos;existe plus.
        </p>

        <div className="not-found_actions">
          <Link href="/" className="not-found_button">
            Retour à l&apos;accueil
          </Link>

          <Link href="/activites" className="not-found_link">
            Découvrir nos activités
          </Link>
        </div>
      </div>
    </main>
  );
}
