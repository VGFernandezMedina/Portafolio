import { Col, Container, Image, Modal, Row } from "react-bootstrap";
import "./Certificados.css";
import Separador from "../separador/Separador";
import { LiaCertificateSolid } from "react-icons/lia";
import modulo1 from "/modulo-1.webp";
import modulo2 from "/modulo-2.webp";
import modulo3 from "/modulo-3.webp";
import diseñoUI from "/Certificado-Diseño-UI.webp";
import fullstack from "/fullstack.webp";
import logica from "/Certificado-Logica.webp";
import typescript from "/Certificado-TypeScript.webp";
import { useState } from "react";
import { PiCertificate } from "react-icons/pi";

const Certificados = () => {
  const [show, setShow] = useState(false);
  const [imgSeleccionada, setImgSeleccionada] = useState(null);

  const handleClose = () => setShow(false);
  const handleShow = (img) => {
    setImgSeleccionada(img);
    setShow(true);
  };

  return (
    <Container fluid as="section" id="certificados" className="certificados">
      <div className="div-width">
        <Separador
          title="Certificados"
          Icon={LiaCertificateSolid}
          iconClass="certificados-icon"
        />
        <p className="parrafo py-4">
          Estos certificados respaldan mis conocimientos y habilidades
          adquiridas a lo largo de distintos cursos y capacitaciones,
          demostrando mi compromiso con el crecimiento profesional.
        </p>
        <Container fluid className="g-0">
          <Row>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(modulo1)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Creación y Diseño de páginas web
                    </h2>
                    <p className="descripcion-certificado">
                      Desarrollo de sitios web utilizando HTML y CSS, con
                      diseños adaptables y funcionales.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1100"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(modulo2)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Desarrollo web con React
                    </h2>
                    <p className="descripcion-certificado">
                      Creación de interfaces dinámicas y reutilizables mediante
                      React y sus principales herramientas.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1200"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(modulo3)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Integración de base de datos
                    </h2>
                    <p className="descripcion-certificado">
                      Conexión y gestión de bases de datos mediante operaciones
                      CRUD.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1300"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(fullstack)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Desarrollador Fullstack
                    </h2>
                    <p className="descripcion-certificado">
                      Desarrollo integral de aplicaciones web, desde el frontend
                      hasta el backend.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1400"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(diseñoUI)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Diseño UI con Figma
                    </h2>
                    <p className="descripcion-certificado">
                      Diseño de interfaces y prototipos enfocados en la
                      experiencia del usuario.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1500"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(typescript)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Especialización en TypeScript
                    </h2>
                    <p className="descripcion-certificado">
                      Desarrollo con tipado estático para crear aplicaciones más
                      robustas y mantenibles.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
            <Col
              xs="6"
              sm="4"
              md="4"
              lg="3"
              className="col-certificados"
              data-aos="fade-up"
              data-aos-duration="1600"
            >
              <article
                className="card-certificado"
                onClick={() => handleShow(logica)}
              >
                <div className="div-certificado card-front">
                  <div className="w-100 h-100 d-flex flex-column  align-items-center">
                    <div className="div-icon-certificado">
                      <PiCertificate className="icon-check-certificado" />
                    </div>
                    <h2 className="m-0 title-certificado">
                      Logica de programación
                    </h2>
                    <p className="descripcion-certificado">
                      Resolución de problemas mediante algoritmos, funciones y
                      estructuras de control.
                    </p>
                  </div>
                </div>
              </article>
            </Col>
          </Row>
        </Container>
        <Modal show={show} onHide={handleClose} centered size="lg">
          <Modal.Body className="text-center">
            {imgSeleccionada && (
              <Image src={imgSeleccionada} alt="Certificado" fluid />
            )}
          </Modal.Body>
        </Modal>
      </div>
    </Container>
  );
};

export default Certificados;
