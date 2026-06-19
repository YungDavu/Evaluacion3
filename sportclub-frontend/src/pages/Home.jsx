import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
// 1. Importas el logo
import logoSportclub from "../assets/logo-sportclub.jpeg";

function Home() {
  return (
    <section className="page-default">
      <div className="hero">
        <div className="hero-decor">
          <span className="decor decor-1"></span>
          <span className="decor decor-2"></span>
          <span className="decor decor-3"></span>
        </div>
        <div className="hero-copy">
          <Container className="text-start">
            <Row className="align-items-center">
              <Col md={7}>
                <img
                  src={logoSportclub}
                  alt="SportClub"
                  className="img-fluid mb-4 shadow"
                  style={{ maxWidth: '160px', borderRadius: '12px' }}
                />
                <h1 className="fw-bold display-4 mb-3">Bienvenido a SportClub</h1>
                <p className="lead text-white mb-4">
                  Tu energía empieza aquí. Gestiona tus deportes, entrenamientos y únete a la comunidad.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Button as={Link} to="/login" variant="primary" size="lg" className="px-5 rounded-pill">
                    Ingresar a mi cuenta
                  </Button>
                  <Button as={Link} to="/register" variant="outline-primary" size="lg" className="px-5 rounded-pill">
                    Crear cuenta
                  </Button>
                </div>
              </Col>

              <Col md={5}>
                <div className="hero-card glass-panel">
                  <h3 className="mb-2">Tu entrenamiento</h3>
                  <p className="mb-3">Programas diseñados para mejorar tu rendimiento semanal.</p>
                  <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                    <li>⚡ Rutinas adaptadas</li>
                    <li>🏆 Seguimiento de progreso</li>
                    <li>🤝 Comunidad activa</li>
                  </ul>
                  <div style={{ marginTop: 18 }}>
                    <Button as={Link} to="/user/clases" variant="primary" size="md" className="px-4">
                      Explorar clases
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </section>
  )
}

export default Home;