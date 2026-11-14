import { Badge, Button, Card, Stack } from "react-bootstrap";
import "./CardC.css";
import { Link, useNavigate } from "react-router-dom";
import { BiWorld } from "react-icons/bi";
import { FiEye } from "react-icons/fi";

const CardC = ({ project }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/proyectos/${project.id}`);
  };

  return (
    <Card
      className="card-personalizada mb-3"
      onClick={handleClick}
      style={{ cursor: "pointer" }}
    >
      <div className="card-img-container">
        <Badge className="card-etiqueta-img">{project.badgeImg}</Badge>
        <Card.Img
          variant="top"
          src={project.imgMain}
          className="img-fluid"
          alt={project.title}
        />
        <div className="etiquetas-tech">
          <Stack direction="horizontal" gap={2} className="flex-wrap">
            {project.technologies.map((tech, index) => (
              <Badge className="card-etiqueta" key={index}>
                {tech}
              </Badge>
            ))}
          </Stack>
        </div>
      </div>
      <Card.Body className="card-body d-flex flex-column">
        <div className="d-flex gap-3 mb-3 title-card">
          <Card.Title className="card-titulo mb-0">{project.title}</Card.Title>
          <span className={`status-card ${project.status}`}>
            <span className="punto-card"></span>
            {project.span}
          </span>
        </div>
        <Card.Text className="card-texto">{project.description}</Card.Text>
        <div className="card-buttons gap-2">
          {project.web && (
            <Button
              as="a"
              href={project.web}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="card-btn-primary"
            >
              <BiWorld className="icon-card" />
              Sitio Web
            </Button>
          )}
          <Button
            as={Link}
            to={`/proyectos/${project.id}`}
            onClick={(e) => e.stopPropagation()}
            className="card-btn-secondary"
          >
            <FiEye className="icon-card" />
            Ver más
          </Button>
          {/* {project.repoFront && (
            <Button
              as="a"
              href={project.repoFront}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="d-flex justify-content-center align-items-center gap-1"
            >
              <FaGithub className="icon-card" />
              Frontend
            </Button>
          )}
          {project.repoBack && (
            <Button
              as="a"
              href={project.repoBack}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="d-flex justify-content-center align-items-center gap-1"
            >
              <FaGithub className="icon-card" />
              Backend
            </Button>
          )} */}
        </div>
        {/* <div className="mt-4">
          <Stack direction="horizontal" gap={2} className="flex-wrap">
            {project.technologies.map((tech, index) => (
              <Badge className="card-etiqueta" key={index}>
                {tech}
              </Badge>
            ))}
          </Stack>
        </div> */}
      </Card.Body>
    </Card>
  );
};

export default CardC;
