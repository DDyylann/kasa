import { Link } from "react-router";
import "./Card.scss";

function Card({ id, title, cover }) {
  return (
    <Link className="card" to={`/logement/${id}`}>
      <img className="card__image" src={cover} alt={title} />
      <h2 className="card__title">{title}</h2>
    </Link>
  );
}

export default Card;