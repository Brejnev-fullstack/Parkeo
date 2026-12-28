import AboutHero from "@/components/about/AboutHero/AboutHero";
import OurStory from "@/components/about/OurStory/OurStory";
import OurValues from "@/components/about/OurValues/OurValues";
import OurCommitment from "@/components/about/OurCommitment/OurCommitment";
import AboutCTA from "@/components/about/AboutCTA/AboutCTA";

export const metadata = {
  title: "À propos | Parkeo",
  description:
    "Découvrez l'univers Parkeo, notre vision et notre engagement pour des expériences inoubliables.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <OurValues />
      <OurCommitment />
      <AboutCTA />
    </>
  );
}