import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
// 1. Importas la imagen desde la carpeta assets
import logoSportclub from "../assets/logo-sportclub.jpeg"; 

function NavigationBar() {
  const navigate = useNavigate();

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        {/* 2. Añades la etiqueta img dentro del Navbar.Brand */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src={logoSportclub}
            alt="Logo SportClub"
            width="40"
            height="40"
            className="d-inline-block align-top me-2 rounded-circle" // rounded-circle lo hará redondito (opcional)
            style={{ objectFit: "cover" }}
          />
          <span className="fw-bold">SportClub</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/register">Crear cuenta</Nav.Link>
            <Button variant="outline-light" className="ms-2" onClick={() => navigate('/login')}>
              Iniciar Sesión
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;