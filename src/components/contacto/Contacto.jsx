import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";

import "./Contacto.css";

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrores({
      ...errores,
      [name]: "",
    });

    setEstado("");
  }

  function validarFormulario() {
    const nuevosErrores = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = "Ingresá tu nombre.";
    } else if (formData.nombre.trim().length < 2) {
      nuevosErrores.nombre = "Mínimo 2 caracteres.";
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = "Ingresá tu correo.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nuevosErrores.email = "Ingresá un correo válido.";
    }

    if (!formData.mensaje.trim()) {
      nuevosErrores.mensaje = "Escribí un mensaje.";
    } else if (formData.mensaje.trim().length < 10) {
      nuevosErrores.mensaje = "Mínimo 10 caracteres.";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validarFormulario()) return;

    console.log("Datos del formulario:", formData);

    setEstado("¡Los datos son válidos!");
  }

  return (
    <section className="contacto-section" id="contacto">
      <Container fluid className="div-width">
        <div className="contacto-container">
          <Row className="g-4 align-items-stretch">
            {/* COLUMNA IZQUIERDA */}
            <Col xs={12} lg={5}>
              <div className="contacto-info">
                <div className="contacto-info-header">
                  <span className="contacto-etiqueta">CONTACTO</span>

                  <h3>¡Hablemos!</h3>

                  <p>
                    Si tenés alguna idea, consejo, proyecto en mente o alguna
                    propuesta, ¡escribime! Estoy abierto a nuevas oportunidades,
                    colaboraciones y desafíos.
                  </p>
                </div>

                <div className="contacto-datos">
                  <a
                    href="mailto:tu-correo@gmail.com"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiMail />
                    </span>

                    <span>
                      <small>Correo electrónico</small>
                      <strong>tu-correo@gmail.com</strong>
                    </span>
                  </a>

                  <a href="tel:+549XXXXXXXXXX" className="contacto-item">
                    <span className="contacto-icono">
                      <FiPhone />
                    </span>

                    <span>
                      <small>Teléfono</small>
                      <strong>+54 9 XXX XXX XXXX</strong>
                    </span>
                  </a>

                  <a
                    href="https://github.com/TU-USUARIO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiGithub />
                    </span>

                    <span>
                      <small>GitHub</small>
                      <strong>Mi perfil de GitHub</strong>
                    </span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/TU-USUARIO/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiLinkedin />
                    </span>

                    <span>
                      <small>LinkedIn</small>
                      <strong>Mi perfil de LinkedIn</strong>
                    </span>
                  </a>
                </div>
              </div>
            </Col>

            {/* COLUMNA DERECHA */}
            <Col xs={12} lg={7}>
              <div className="contacto-form-container">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="contacto-campo">
                    <label htmlFor="nombre">Tu nombre</label>

                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      placeholder="¿Cómo te llamás?"
                      value={formData.nombre}
                      onChange={handleChange}
                      className={errores.nombre ? "campo-error" : ""}
                    />

                    {errores.nombre && (
                      <span className="mensaje-error">{errores.nombre}</span>
                    )}
                  </div>

                  <div className="contacto-campo">
                    <label htmlFor="email">Correo electrónico</label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="ejemplo@correo.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={errores.email ? "campo-error" : ""}
                    />

                    {errores.email && (
                      <span className="mensaje-error">{errores.email}</span>
                    )}
                  </div>

                  <div className="contacto-campo">
                    <label htmlFor="mensaje">Tu mensaje</label>

                    <textarea
                      id="mensaje"
                      name="mensaje"
                      placeholder="Contame un poco sobre tu idea o propuesta..."
                      rows="6"
                      value={formData.mensaje}
                      onChange={handleChange}
                      className={errores.mensaje ? "campo-error" : ""}
                    />

                    {errores.mensaje && (
                      <span className="mensaje-error">{errores.mensaje}</span>
                    )}
                  </div>

                  {estado && (
                    <p className="mensaje-estado" role="status">
                      {estado}
                    </p>
                  )}

                  <button type="submit" className="contacto-submit">
                    Enviar mensaje
                    <FiSend />
                  </button>
                </form>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}

export default Contacto;
