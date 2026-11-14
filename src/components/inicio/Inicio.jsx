import { Container } from "react-bootstrap";
import "./Inicio.css";
import {
  FaFileDownload,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import Curriculum from "/Fernandez Medina Desarrollador Fullstack CV.pdf";
import ScrollIndicator from "../scrollIndicator/ScrollIndicator";
import { useEffect } from "react";

const Inicio = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/particles.js";
    script.onload = () => {
      window.particlesJS.load("particles-js", "/particles.json");
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <Container fluid as="section" id="inicio" className="inicio text-center">
      <div
        id="particles-js"
        style={{
          position: "absolute",
          width: "100%",
          height: "90vh",
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      ></div>
      <div className="div-width">
        <p className="pb-2 pt-5" data-aos="fade-up" data-aos-duration="1000">
          Hola! Un gusto conocerte 👋 soy
        </p>
        <h1 data-aos="fade-up" data-aos-duration="1200">
          Gabriel Fernández | Desarrollador
        </h1>
        <span
          className="py-4 gap-3 align-items-center"
          data-aos="fade-up"
          data-aos-duration="1400"
        >
          <span className="punto"></span>Disponible para trabajar
        </span>
        <ul className="iconos-sociales">
          <li data-aos="fade-up" data-aos-duration="1600">
            <a
              href="https://github.com/VGFernandezMedina"
              target="_blank"
              rel="noopener noreferrer"
              className="github"
            >
              <FaGithub />
              <span className="texto-icono">GitHub</span>
            </a>
          </li>
          <li data-aos="fade-up" data-aos-duration="1700">
            <a
              href="https://www.linkedin.com/in/vgabriel-fernandezm/"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin"
            >
              <FaLinkedin />
              <span className="texto-icono">Linkedin</span>
            </a>
          </li>
          <li data-aos="fade-up" data-aos-duration="1800">
            <a
              href="mailto:gabrielfernandez090997@gmail.com?subject=Consulta%20desde%20tu%20portafolio&body=Hola%20Gabriel,%20me%20gustar%C3%ADa%20hablar%20contigo."
              target="_blank"
              rel="noopener noreferrer"
              className="correo"
            >
              <MdOutlineMail />
              <span className="texto-icono">Email</span>
            </a>
          </li>
          <li data-aos="fade-up" data-aos-duration="1900">
            <a
              href="https://wa.me/5493816135750?text=Hola%20Gabriel!%20Vi%20tu%20portafolio%20y%20quiero%20contactarte."
              target="_blank"
              rel="noopener noreferrer"
              className="wpp"
            >
              <FaWhatsapp />
              <span className="texto-icono">WhatsApp</span>
            </a>
          </li>
          <li data-aos="fade-up" data-aos-duration="2000">
            <a
              href={Curriculum}
              target="_blank"
              rel="noopener noreferrer"
              className="cv"
            >
              <FaFileDownload />
              <span className="texto-icono">Currículum</span>
            </a>
          </li>
        </ul>
      </div>
      <ScrollIndicator />
    </Container>
  );
};

export default Inicio;
