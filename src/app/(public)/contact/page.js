import ContactHero from "@/components/contact/ContactHero/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo/ContactInfo";
import OpeningHours from "@/components/contact/OpeningHours/OpeningHours";
import ContactForm from "@/components/contact/ContactForm/ContactForm";

export const metadata = {
  title: "Contact | Parkeo",
  description:
    "Contactez l'équipe Parkeo pour toute question concernant nos activités et vos réservations.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <OpeningHours />
      <ContactForm />
    </>
  );
}
