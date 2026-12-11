import { Container } from "react-bootstrap";
import "./NavbarC.css";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
import logo from "/logo.webp";
import { Link, NavLink } from "react-router-dom";
import { CgArrowTopRight } from "react-icons/cg";

const NavbarC = () => {
  const [expanded, setExpanded] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        setShowNavbar(true);
        lastScrollY.current = currentScrollY;
        return;
      }
      if (currentScrollY > lastScrollY.current + 10 && currentScrollY > 100) {
        setShowNavbar(false);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setShowNavbar(true);
      }
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Navbar
      expand="md"
      expanded={expanded}
      className={`navbar-normal ${
        showNavbar ? "navbar-visible" : "navbar-hidden"
      }`}
    >
      <Container fluid>
        <Link className="navbar-logo" to="/">
          <img src={logo} alt="Logo" />
        </Link>
        <Navbar.Toggle
          onClick={() => setExpanded(!expanded)}
          aria-controls="responsive-navbar-nav"
          className={`nav-toggle ${expanded ? "open" : ""}`}
        >
          <span className="custom-toggler-icon">
            {expanded ? (
              <AiOutlineClose className="icon-navbar" />
            ) : (
              <GiHamburgerMenu className="icon-navbar" />
            )}
          </span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="position-absolute start-50 translate-middle-x nav-center">
            <NavLink
              className="nav-link"
              to="/"
              end
              onClick={() => setExpanded(false)}
            >
              Inicio
              <CgArrowTopRight className="nav-mobile-arrow" />
            </NavLink>
            <NavLink
              className="nav-link"
              to="/proyectos"
              onClick={() => setExpanded(false)}
            >
              Proyectos
              <CgArrowTopRight className="nav-mobile-arrow" />
            </NavLink>
            <NavLink
              className="nav-link"
              to="/servicios"
              onClick={() => setExpanded(false)}
            >
              Servicios
              <CgArrowTopRight className="nav-mobile-arrow" />
            </NavLink>
          </Nav>
          <Nav className="nav-right">
            <Link
              to="/#contacto"
              className="btn-contacto-nav"
              onClick={() => setExpanded(false)}
            >
              Contacto
              <CgArrowTopRight size={16} />
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarC;
