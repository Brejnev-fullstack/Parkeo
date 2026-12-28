import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "PARKEO | Réservez votre aventure",
  description:
    "Découvrez nos activités et réservez des expériences inoubliables.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={inter.variable}>
        {children}
      </body>
    </html>
  );
}
