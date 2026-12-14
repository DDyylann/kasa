import { Navigate, useParams } from "react-router";
import Slideshow from "../../components/Slideshow/Slideshow";
import Collapse from "../../components/Collapse/Collapse";
import Tag from "../../components/Tag/Tag";
import Host from "../../components/Host/Host";
import Rating from "../../components/Rating/Rating";
import logements from "../../data/logements.json";
import "./Housing.scss";

function Housing() {
  const { id } = useParams();
  const logement = logements.find((item) => item.id === id);

  if (!logement) return <Navigate to="/404" replace />;

  const { title, pictures, description, host, rating, location, equipments, tags } =
    logement;

  return (
    <>
      <Slideshow pictures={pictures} title={title} />

      <section className="housing__info">
        <div className="housing__main">
          <h1 className="housing__title">{title}</h1>
          <p className="housing__location">{location}</p>
          <ul className="housing__tags">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </ul>
        </div>

        <div className="housing__side">
          <Host name={host.name} picture={host.picture} />
          <Rating value={Number(rating)} />
        </div>
      </section>

      <section className="housing__collapses">
        <Collapse title="Description">
          <p>{description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul>
            {equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </section>
    </>
  );
}

export default Housing;