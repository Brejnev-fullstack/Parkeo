import Image from "next/image";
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
          <Image
            src={image}
            alt={title}
            width={400}
            height={280}
            className="card-image"
            sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
          />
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
