import Link from "next/link";
import "./Footer.css";

const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "Activités", href: "/activites" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

function Footer() {
  const currentYear = 2026;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer_main">
          <div className="footer_brand">
            <Link href="/" className="footer_logo">
              Parkeo<span>.</span>
            </Link>

            <p>Vivez l&apos;expérience. Réservez l&apos;aventure.</p>
          </div>

          <nav
            className="footer_navigation"
            aria-label="Navigation de pied de page"
          >
            <h2>Navigation</h2>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer_information">
            <h2>Informations</h2>

            <ul>
              <li>
                <Link href="/conditions-generales">Conditions générales</Link>
              </li>

              <li>
                <Link href="/politique-confidentialite">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer_bottom">
          <p>© {currentYear} Parkeo. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
