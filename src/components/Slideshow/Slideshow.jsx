import { useState } from "react";
import arrowLeft from "../../assets/arrow-left.svg";
import arrowRight from "../../assets/arrow-right.svg";
import "./Slideshow.scss";

function Slideshow({ pictures, title }) {
  const [current, setCurrent] = useState(0);

  const total = pictures.length;
  const hasSeveral = total > 1;

  const goToPrevious = () => setCurrent((index) => (index - 1 + total) % total);
  const goToNext = () => setCurrent((index) => (index + 1) % total);

  if (total === 0) return null;

  return (
    <section className="slideshow">
      <img
        key={current}
        className="slideshow__image"
        src={pictures[current]}
        alt={`${title}, photo ${current + 1} sur ${total}`}
      />

      {hasSeveral && (
        <> 
          <button type="button" className="slideshow__arrow slideshow__arrow--right" onClick={goToNext} aria-label="Image suivante">
            <img src={arrowRight} alt="" />
          </button>
          <button type="button" className="slideshow__arrow slideshow__arrow--left" onClick={goToPrevious} aria-label="Image précédente">
            <img src={arrowLeft} alt="" />
          </button>
          <p className="slideshow__counter">
            {current + 1}/{total}
          </p> 
        </>
      )}
    </section>
  );
}

export default Slideshow;