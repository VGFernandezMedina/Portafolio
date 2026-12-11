import { Button, Col, Container, Row } from "react-bootstrap";
import "./Proyectos.css";
import Separador from "../separador/Separador";
import { GoProjectRoadmap } from "react-icons/go";
import proyectos from "../../data/projectsData";
import CardC from "../card/CardC";
import {
  IoArrowForward,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Proyectos = () => {
  const proyectosRecientes = [...proyectos].sort(
    (a, b) => new Date(b.orderDate) - new Date(a.orderDate),
  );

  return (
    <Container fluid as="section" id="proyectos" className="py-5 proyectos">
      <div className="div-width">
        <Separador
          title="Proyectos"
          Icon={GoProjectRoadmap}
          iconClass="proyectos-icon"
        />
        <p className="parrafo pt-4 pb-5">
          Estos proyectos representan un paso más en mi crecimiento como
          desarrollador, donde aplico constantemente los conocimientos
          adquiridos en este camino de la programación.
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex gap-2">
            <Button variant="link" className="swiper-prev btn-project">
              <IoChevronBack className="icon-project" />
            </Button>

            <Button variant="link" className="swiper-next btn-project">
              <IoChevronForward className="icon-project" />
            </Button>
          </div>
          <Link to="/proyectos" className="btn btn-allproject">
            <p className="m-0">Ver proyectos</p>
            <IoArrowForward className="icon-allprojects" />
          </Link>
        </div>

        <hr className="hr-white" />

        <Swiper
          className="swiper-cards"
          modules={[Navigation]}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            576: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {proyectosRecientes.map((project) => (
            <SwiperSlide key={project.id}>
              <div
                className="d-flex justify-content-center"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <CardC project={project} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Container>
  );
};

export default Proyectos;
