import { useNavigate, Link, Outlet } from 'react-router-dom';
import { getUser, logout } from '../services/authService';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

function AdminLayout() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-shell">
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/admin/dashboard" className="fw-bold">
            SportClub Admin
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="admin-navbar" />
          <Navbar.Collapse id="admin-navbar">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/admin/dashboard">Dashboard</Nav.Link>
            </Nav>
            <span className="text-white me-3 align-self-center small">
              Bienvenido, <strong>{user?.name || 'Admin'}</strong>
            </span>
            <Button variant="outline-danger" size="sm" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      
      <Container className="mt-4">
        {/* Aquí la app inyectará automáticamente vistas como AdminDashboard */}
        <Outlet />
      </Container>
    </div>
  );
}

export default AdminLayout;