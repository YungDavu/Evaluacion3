import { Link, Outlet, useLocation } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'
import { useAuth } from '../context/AuthContext'
import { capitalizar } from '../utils/roleConfig'

function CoachSidebarLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const nombre = user?.full_name || user?.name || 'Coach'
  const email = (user?.email || '').toLowerCase() || '—'

  const isActive = (path) => location.pathname === path

  return (
    <>
      <EnergyBackground />
      <main className="admin-layout coach-shell" style={{ gridTemplateColumns: '260px 1fr', gap: '16px' }}>
        <aside className="gu-sidebar" style={{ background: 'rgba(11, 78, 62, 0.92)', borderColor: 'rgba(93, 255, 125, 0.18)' }}>
          <div className="gu-sidebar-brand brand" style={{ color: '#e8fde9' }}>
            <span className="brand-mark">SC</span>
            <div>
              <strong>Entrenador</strong>
              <small>Mi Panel</small>
            </div>
          </div>

          <div className="gu-admin-info" style={{ color: '#e8fde9' }}>
            <div className="gu-admin-avatar">👤</div>
            <div>
              <strong>{capitalizar(nombre)}</strong>
              <br />
              <small>{email}</small>
            </div>
          </div>

          <nav className="gu-nav">
            <Link className={`gu-nav-link ${isActive('/coach/dashboard') ? 'active' : ''}`} to="/coach/dashboard">
              <span className="gu-nav-icon">🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/coach/mis-alumnos') ? 'active' : ''}`} to="/coach/mis-alumnos">
              <span className="gu-nav-icon">👥</span>
              <span>Mis Alumnos</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/coach/mi-horario') ? 'active' : ''}`} to="/coach/mi-horario">
              <span className="gu-nav-icon">📅</span>
              <span>Mi Horario</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/coach/reportes') ? 'active' : ''}`} to="/coach/reportes">
              <span className="gu-nav-icon">📊</span>
              <span>Reportes</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/coach/perfil') ? 'active' : ''}`} to="/coach/perfil">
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
          <div className="gu-topbar" style={{ background: 'rgba(11, 78, 62, 0.92)', borderColor: 'rgba(93, 255, 125, 0.18)' }}>
            <div>
              <div className="gu-topbar-titulo" style={{ color: '#e8fde9' }}>Entrenador</div>
            </div>
            <div className="gu-topbar-user">
              <div>
                <div className="gu-topbar-nombre" style={{ color: '#e8fde9' }}>{capitalizar(nombre)}</div>
                <div className="gu-topbar-email" style={{ color: '#e8fde9' }}>{email}</div>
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

export default CoachSidebarLayout
