import { Container } from "react-bootstrap";
import "./Cta.css";
import { Link } from "react-router-dom";

const Cta = () => {
  return (
    <Container fluid as="section" className="publicidad-servicio">
      <div data-aos="fade-up" data-aos-duration="600" data-aos-delay="200">
        <h2>¿Buscás una página web para tu negocio?</h2>
        <p className="pb-2">
          Conocé los planes disponibles, los servicios adicionales y cómo
          trabajo en cada proyecto.
        </p>
        <Link to="/servicios" className="btn btn-servicios">
          <span className="m-0">Ver planes y servicios</span>
        </Link>
      </div>
    </Container>
  );
};

export default Cta;
