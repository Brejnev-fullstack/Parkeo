import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";

export default function HomePage() {
  return (
    <main className="container">
      <h1>Adventure Park</h1>
      <p>Vivez l'expérience. Réservez l'aventure.</p>

      <section style={{ marginTop: "40px" }}>
        <h2>Nos activités</h2>

        <div className="activities-grid">
          <Card
            image="/images/tyrolienne.jpg"
            title="Tyrolienne"
            description="Survolez la forêt et profitez de sensations fortes."
            price={25}
            badge="Disponible"
          >
            <Button size="small">Découvrir</Button>
          </Card>

          <Card
            image="/images/escalade.jpg"
            title="Escalade"
            description="Testez votre agilité sur nos parcours d'escalade."
            price={18}
            badge="Disponible"
          >
            <Button size="small">Découvrir</Button>
          </Card>
        </div>
      </section>
    </main>
  );
}
