import "./OurStory.css";

export default function OurStory() {
  return (
    <section className="our-story">
      <div className="our-story_container">
        <div className="our-story_content">
          <span className="our-story_eyebrow">NOTRE UNIVERS</span>

          <h2 className="our-story_title">
            Une vision simple : rendre l&apos;aventure accessible à tous.
          </h2>

          <p className="our-story_text">
            Parkeo est né d&pos;une envie : proposer un espace où chacun peut
            découvrir de nouvelles activités, repousser ses limites et partager
            des moments mémorables.
          </p>

          <p className="our-story_text">
            Que vous soyez amateur de sensations fortes, passionné de nature ou
            simplement à la recherche d&apos;une sortie en famille, nous souhaitons
            vous offrir une expérience adaptée à vos envies.
          </p>
        </div>

        <div className="our-story_highlight">
          <span className="our-story_highlight-icon" aria-hidden="true">
            ✦
          </span>

          <p>
            Chaque activité est une occasion de découvrir, de partager et de
            créer des souvenirs.
          </p>

          <span className="our-story_highlight-label">L&apos;ESPRIT PARKEO</span>
        </div>
      </div>
    </section>
  );
}
