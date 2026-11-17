import { useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { FiMail, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { RiContactsBook3Line } from "react-icons/ri";
import { FaWhatsapp } from "react-icons/fa";
import { BsArrowUpRight } from "react-icons/bs";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import "./Contacto.css";
import Separador from "../separador/Separador";

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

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

  async function handleSubmit(e) {
    e.preventDefault();

    const formularioValido = validarFormulario();
    if (!formularioValido) {
      return;
    }

    const datosLimpios = {
      nombre: formData.nombre.trim(),
      email: formData.email.trim(),
      mensaje: formData.mensaje.trim(),
    };

    try {
      setEnviando(true);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          nombre: datosLimpios.nombre,
          email: datosLimpios.email,
          mensaje: datosLimpios.mensaje,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      toast.success("Mensaje enviado correctamente! Gracias por contactarme.");

      setFormData({
        nombre: "",
        email: "",
        mensaje: "",
      });

      setErrores({});
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);

      toast.error(
        "No se pudo enviar el mensaje. Intentá nuevamente más tarde.",
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section
      className="contacto-section"
      id="contacto"
      aria-labelledby="contacto-titulo"
    >
      <Container fluid className="div-width">
        <div className="contacto-container">
          <Row className="g-5 align-items-stretch">
            <Col xs={12} lg={5}>
              <div className="contacto-info">
                <div className="contacto-info-header">
                  <Separador
                    title="Contacto"
                    Icon={RiContactsBook3Line}
                    iconClass="contacto-icon"
                  />

                  <p>
                    Si tenés alguna idea, consejo, proyecto en mente o alguna
                    propuesta, escribime! Estoy abierto a nuevas oportunidades y
                    colaboraciones.
                  </p>
                </div>
                <div className="contacto-datos">
                  <a
                    href="mailto:gabrielfernandez090997@gmail.com"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiMail className="icon" />
                    </span>
                    <span>
                      <small>Correo electrónico</small>
                      <strong>
                        gabrielfernandez090997@gmail.com
                        <BsArrowUpRight size={12} />
                      </strong>
                    </span>
                  </a>

                  <a
                    href="https://wa.me/5493816135750"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FaWhatsapp className="icon" />
                    </span>

                    <span>
                      <small>Teléfono</small>
                      <strong>
                        +54 9 381 613 5750
                        <BsArrowUpRight size={12} />
                      </strong>
                    </span>
                  </a>

                  <a
                    href="https://github.com/VGFernandezMedina"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiGithub className="icon" />
                    </span>

                    <span>
                      <small>GitHub</small>
                      <strong>
                        VGFernandezMedina
                        <BsArrowUpRight size={12} />
                      </strong>
                    </span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/vgabriel-fernandezm/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacto-item"
                  >
                    <span className="contacto-icono">
                      <FiLinkedin className="icon" />
                    </span>

                    <span>
                      <small>LinkedIn</small>
                      <strong>
                        Victor Gabriel Fernandez Medina
                        <BsArrowUpRight size={12} />
                      </strong>
                    </span>
                  </a>
                </div>
              </div>
            </Col>

            <Col xs={12} lg={7}>
              <div className="contacto-form-container">
                <form onSubmit={handleSubmit} noValidate>
                  <div className="contacto-campo">
                    <label htmlFor="nombre">Tu nombre</label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      placeholder="Cómo te llamás?"
                      value={formData.nombre}
                      onChange={handleChange}
                      className={errores.nombre ? "campo-error" : ""}
                      aria-invalid={!!errores.nombre}
                      disabled={enviando}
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
                      aria-invalid={!!errores.email}
                      disabled={enviando}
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
                      aria-invalid={!!errores.mensaje}
                      disabled={enviando}
                    />

                    {errores.mensaje && (
                      <span className="mensaje-error">{errores.mensaje}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="contacto-submit"
                    disabled={enviando}
                    aria-busy={enviando}
                  >
                    {enviando ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensaje
                        <FiSend />
                      </>
                    )}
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
