import starActive from "../../assets/star-active.svg";
import starInactive from "../../assets/star-inactive.svg";
import "./Rating.scss";

const stars = [1, 2, 3, 4, 5]; 

function Rating({ value }) {
    return (
        <div className="rating" role="img" aria-label={`Note : ${value} sur 5`}>
            {stars.map((star) => (
                <img key={star} className="rating__star" src={star <= value ? starActive : starInactive} alt="" />
            ))}
        </div>
    );
}

export default Rating;