import "./Banner.scss";

function Banner({ image, text }) {
    return (
        <section
            className={text ? "banner banner--dark" : "banner"}
            style={{ backgroundImage: `url(${image})` }}
        >
            {text && <h1 className="banner__text">{text}</h1>}    
        </section>
    )
}

export default Banner;