import { Link, Outlet, useLocation } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'
import { useAuth } from '../context/AuthContext'
import { capitalizar } from '../utils/roleConfig'

// Layout con panel lateral (sidebar), fiel a gestionUsuarios.html.
// Pensado para crecer con más módulos de administración
// (Deportes, Equipos, Entrenamientos, Reportes...).
function AdminSidebarLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const nombre = user?.full_name || user?.name || 'Admin'
  const email = (user?.email || '').toLowerCase() || '—'

  const isActive = (path) => location.pathname === path

  return (
    <>
      <EnergyBackground />
      <main className="admin-layout admin-shell">
        <aside className="gu-sidebar">
          <div className="gu-sidebar-brand brand">
            <span className="brand-mark">SC</span>
            <div>
              <strong>Sistema Deportivo</strong>
              <small>Zona admin</small>
            </div>
          </div>

          <div className="gu-admin-info">
            <div className="gu-admin-avatar">👤</div>
            <div>
              <strong>{capitalizar(nombre)}</strong>
              <br />
              <small>{email}</small>
            </div>
          </div>

          <nav className="gu-nav">
            <Link className={`gu-nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`} to="/admin/dashboard">
              <span className="gu-nav-icon">🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/admin/usuarios') ? 'active' : ''}`} to="/admin/usuarios">
              <span className="gu-nav-icon">👥</span>
              <span>Usuarios</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/admin/deportes') ? 'active' : ''}`} to="/admin/deportes">
              <span className="gu-nav-icon">🏅</span>
              <span>Deportes</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/admin/equipos') ? 'active' : ''}`} to="/admin/equipos">
              <span className="gu-nav-icon">🏋️</span>
              <span>Equipos</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/admin/entrenamientos') ? 'active' : ''}`} to="/admin/entrenamientos">
              <span className="gu-nav-icon">📋</span>
              <span>Entrenamientos</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/admin/reportes') ? 'active' : ''}`} to="/admin/reportes">
              <span className="gu-nav-icon">📊</span>
              <span>Reportes</span>
            </Link>
            <Link className="gu-nav-link" to="/admin/perfil">
              <span className="gu-nav-icon">👤</span>
              <span>Perfil</span>
            </Link>
          </nav>

          <Link className="gu-cerrar-sesion" to="/" onClick={logout}>
            <span>🚪</span>
            <span>Cerrar sesión</span>
          </Link>
        </aside>

        <section className="gu-main">
          <div className="gu-topbar">
            <div>
              <div className="gu-topbar-titulo">Sistema Deportivo</div>
            </div>
            <div className="gu-topbar-user">
              <div>
                <div className="gu-topbar-nombre">{capitalizar(nombre)}</div>
                <div className="gu-topbar-email">{email}</div>
              </div>
              <div className="gu-topbar-avatar">👤</div>
            </div>
          </div>

          <Outlet />
        </section>
      </main>
    </>
  )
}

export default AdminSidebarLayout
