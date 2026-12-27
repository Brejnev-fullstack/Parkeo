import Link from "next/link";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header_container container">
        {/* Logo */}
        <Link href="/" className="header_logo">
          Parkeo<span>.</span>
        </Link>

        {/* Navigation */}
        <nav className="header_nav" aria-label="Navigation principale">
          <Link href="/" className="header_link">
            Accueil
          </Link>

          <Link href="/activites" className="header_link">
            Activités
          </Link>

          <Link href="/a-propos" className="header_link">
            À propos
          </Link>

          <Link href="/contact" className="header_link">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="header_actions">
          <Link href="/connexion" className="header_login">
            Connexion
          </Link>

          <Link href="/inscription" className="header_register">
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </header>
  );
}
