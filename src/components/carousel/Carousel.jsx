import Marquee from "react-fast-marquee";
import "./Carousel.css";

const tecnologias = [
  { nombre: "HTML", outline: false },
  { nombre: "CSS", outline: true },
  { nombre: "JAVASCRIPT", outline: false },
  { nombre: "TYPESCRIPT", outline: true },
  { nombre: "REACT", outline: false },
  { nombre: "NODE.JS", outline: true },
  { nombre: "EXPRESS", outline: false },
  { nombre: "MONGODB", outline: true },
  { nombre: "JWT", outline: false },
  { nombre: "FIGMA", outline: true },
];

const Carousel = () => {
  return (
    <section className="carousel">
      <Marquee speed={60} gradient={false} pauseOnHover={true}>
        {tecnologias.map((tech, index) => (
          <span
            className={`tecnologia-item ${tech.outline ? "outline" : ""}`}
            key={index}
          >
            {tech.nombre}
            <span className="tecnologia-separador">✧</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
};

export default Carousel;
