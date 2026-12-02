import { Link, NavLink } from "react-router";
import logo from "../../assets/logo-red.svg";
import "./Header.scss";

function Header() {
    const getClass = ({ isActive}) => isActive ? "header__link header__link--active" : "header__link";

    return (
        <header className="header">
            <Link to="/">
                <img className="header__logo" src={logo} alt="Logo Kasa" />
            </Link>
            <nav className="header__nav">
                <NavLink to="/" end className={getClass}>Accueil</NavLink>
                <NavLink to="/about" className={getClass}>À propos</NavLink>
            </nav>
        </header>
    );
}

export default Header;