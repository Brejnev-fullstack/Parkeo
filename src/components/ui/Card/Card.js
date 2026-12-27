import "./Card.css";

export default function Card({
  image,
  title,
  description,
  price,
  badge,
  children,
}) {
  return (
    <article className="card">
      {image && (
        <div className="card-image-wrapper">
          <img src={image} alt={title} className="card-image" />
        </div>
      )}

      <div className="card-content">
        {badge && <span className="card-badge">{badge}</span>}

        <h3 className="card-title">{title}</h3>

        <p className="card-description">{description}</p>

        <div className="card-footer">
          <div className="card-price">
            {price} €<span> / personne</span>
          </div>

          {children}
        </div>
      </div>
    </article>
  );
}
