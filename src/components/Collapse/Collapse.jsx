import { useState } from "react";
import arrow from "../../assets/arrow.svg";
import "./Collapse.scss";

function Collapse({ title, children}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={isOpen ? "collapse collapse--open" : "collapse"}>
            <button type="button" className="collapse__header" onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen}>
                <span className="collapse__title">{title}</span>
                <img className="collapse__arrow" src={arrow} alt="" />
            </button>

            <div className="collapse__content">
                <div className="collapse__inner">
                    <div className="collapse__body">{children}</div>
                </div>
            </div>
        </div>
    );
}

export default Collapse;