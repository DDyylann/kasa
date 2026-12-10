import Banner from "../../components/Banner/Banner";
import Collapse from "../../components/Collapse/Collapse";
import bannerImage from "../../assets/banner-about.png";
import "./About.scss";

const values = [
  {
    title: "Fiabilité",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
  {
    title: "Respect",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
  {
    title: "Service",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
  {
    title: "Sécurité",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
];

function About() {
  return (
    <>
      <Banner image={bannerImage} />
      <section className="about__list">
        {values.map((value) => (
          <Collapse key={value.title} title={value.title}>
            <p>{value.text}</p>
          </Collapse>
        ))}
      </section>
    </>
  );
}

export default About;