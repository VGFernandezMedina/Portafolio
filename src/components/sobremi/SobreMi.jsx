import { Col, Container, Image, Row } from "react-bootstrap";
import "./SobreMi.css";
import Separador from "../separador/Separador";
import perfil from "/perfil.webp";
import {
  LuBriefcaseBusiness,
  LuMapPin,
  LuUserRoundCheck,
} from "react-icons/lu";

const SobreMi = () => {
  return (
    <Container fluid as="section" id="sobremi" className="py-5 sobremi">
      <div className="div-width">
        <Separador
          title="Sobre mi"
          Icon={LuUserRoundCheck}
          iconClass="sobremi-icon"
        />
        <Container fluid className="cont-parrafo">
          <Row>
            <Col
              sm={{ span: 12, order: 1 }}
              md={{ span: 4, order: 2 }}
              lg={{ span: 4, order: 2 }}
              className="d-flex align-items-center flex-column"
            >
              <div className="perfil-marco">
                <Image
                  src={perfil}
                  roundedCircle
                  fluid
                  className="img-perfil"
                  alt="Foto de perfil de Víctor Gabriel"
                />
              </div>
              <div className="perfil-info">
                <h5>Víctor Gabriel Fernández Medina</h5>

                <p className="perfil-rol">Desarrollador Fullstack</p>

                <div className="d-flex justify-content-evenly gap-4">
                  <div className="perfil-dato">
                    <LuMapPin />
                    <span>Tucumán, Argentina</span>
                  </div>

                  <div className="perfil-dato">
                    <LuBriefcaseBusiness />
                    <span>Freelance</span>
                  </div>
                </div>
              </div>
            </Col>

            <Col
              sm={{ span: 12, order: 2 }}
              md={{ span: 8, order: 1 }}
              lg={{ span: 8, order: 1 }}
              className="pt-4 g-0 col-sobremi"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <p className="parrafo">
                Buenas!! 🙋‍♂️ Soy{" "}
                <span className="texto-naranja">Víctor Gabriel</span>, me formé
                como desarrollador en 2025 en RollingCode School, donde obtuve
                mi certificación como
                <span className="texto-naranja"> Desarrollador Fullstack</span>.
                Durante mi formación participé en proyectos grupales aplicando
                la metodología
                <span className="texto-naranja"> SCRUM</span> y trabajando con
                el stack
                <span className="texto-naranja"> MERN.</span>
              </p>
              <p className="parrafo">
                Actualmente desarrollo
                <span className="texto-naranja"> proyectos personales </span> y
                trabajo de manera{" "}
                <span className="texto-naranja"> Freelance </span> para clientes
                de distintos rubros. En paralelo{" "}
                <span className="texto-naranja">continúo capacitándome </span>{" "}
                con cursos de nuevas tecnologías para poder ampliar mi stack y
                mis conocimientos para asi, aplicarlos en mis proyectos.
              </p>
              <p className="parrafo">
                Me gusta involucrarme en todas las etapas del desarrollo de una
                aplicación: desde el maquetado y diseño de interfaces hasta la
                construcción de APIs, la integración de pasarelas de pago,
                sistemas de autenticación y bases de datos.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </Container>
  );
};

export default SobreMi;
