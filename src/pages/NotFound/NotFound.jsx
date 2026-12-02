import { Link } from "react-router";
import "./NotFound.scss";

function NotFound() {
  return (
    <section className="not-found">
      <h1 className="not-found__code">404</h1>
      <p className="not-found__message">
        Oups! La page que vous demandez n'existe pas.
      </p>
      <Link className="not-found__link" to="/">
        Retourner sur la page d'accueil
      </Link>
    </section>
  );
}
export default NotFound;