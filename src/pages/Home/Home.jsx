import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";
import logements from "../../data/logements.json";
import bannerImage from "../../assets/banner-home.png";
import "./Home.scss";

function Home() {
  return (
    <>
      <Banner image={bannerImage} text="Chez vous, partout et ailleurs" />
      <section className="home__list">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            cover={logement.cover}
          />
        ))}
      </section>
    </>
  );
}

export default Home;