import { Card, Col, Container, Row } from "react-bootstrap";
import "./Servicios.css";
import Separador from "../separador/Separador";
import { GrServices } from "react-icons/gr";
import { IoIosRocket } from "react-icons/io";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { TbWorld } from "react-icons/tb";
import { Link } from "react-router-dom";
import { GoGear } from "react-icons/go";

const Servicios = () => {
  return (
    <Container fluid as="section" id="servicios" className="py-5 servicios">
      <div className="div-width">
        <Separador
          title="Servicios"
          Icon={GrServices}
          iconClass="servicios-icon"
        />
        <p className="parrafo py-4">
          Ayudo a emprendedores, profesionales y pequeñas empresas a crear una
          presencia online profesional mediante sitios web rápidos, atractivos
          para el usuario y adaptados a las necesidades del cliente.
        </p>
        <Container fluid className="g-0">
          <Row className="align-items-stretch py-4">
            <Col
              sm="6"
              md="6"
              lg="3"
              data-aos="fade-up"
              data-aos-delay="0"
              className="pb-4"
            >
              <Card className="card-servicios">
                <Card.Body className="p-4">
                  <div className="div-servicios">
                    <TbWorld size={24} className="servicios-icono" />
                  </div>
                  <Card.Title className="pt-4 titulo-servicios">
                    Sitios web
                  </Card.Title>
                  <Card.Text className="descripcion-servicios pt-1">
                    Diseño y desarrollo de páginas web, responsive y optimizadas
                    para cualquier dispositivo.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col
              sm="6"
              md="6"
              lg="3"
              data-aos="fade-up"
              data-aos-delay="200"
              className="pb-4"
            >
              <Card className="card-servicios">
                <Card.Body className="p-4">
                  <div className="div-servicios">
                    <IoIosRocket size={24} className="servicios-icono" />
                  </div>
                  <Card.Title className="pt-4">Landing Pages</Card.Title>
                  <Card.Text className="descripcion-servicios pt-2">
                    Páginas enfocadas en presentar tu negocio, destacar
                    servicios y facilitar el contacto con clientes.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col
              sm="6"
              md="6"
              lg="3"
              data-aos="fade-up"
              data-aos-delay="300"
              className="pb-4"
            >
              <Card className="card-servicios">
                <Card.Body className="p-4">
                  <div className="div-servicios">
                    <HiOutlineLightningBolt
                      size={24}
                      className="servicios-icono"
                    />
                  </div>
                  <Card.Title className="pt-4">Optimización</Card.Title>
                  <Card.Text className="descripcion-servicios pt-2">
                    Mejor rendimiento, velocidad de carga y mejor experiencia
                    del usuario en todas las paginas.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col
              sm="6"
              md="6"
              lg="3"
              data-aos="fade-up"
              data-aos-delay="400"
              className="pb-4"
            >
              <Card className="card-servicios">
                <Card.Body className="p-4">
                  <div className="div-servicios">
                    <GoGear size={24} className="servicios-icono" />
                  </div>
                  <Card.Title className="pt-4">Soporte</Card.Title>
                  <Card.Text className="descripcion-servicios pt-2">
                    Actualización, corrección y mejoras continuas para mantener
                    tu sitio siempre al día.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <article className="publicidad-servicio" data-aos="fade">
            <h2>¿Buscás una página web para tu negocio?</h2>
            <p className="pb-2">
              Conocé los planes disponibles, los servicios adicionales y cómo
              trabajo en cada proyecto.
            </p>
            <Link to="/servicios" className="btn btn-servicios">
              <span className="m-0">Ver planes y servicios</span>
            </Link>
          </article>
        </Container>
      </div>
    </Container>
  );
};

export default Servicios;
