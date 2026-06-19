import { Link, Outlet, useLocation } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'
import { useAuth } from '../context/AuthContext'
import { capitalizar } from '../utils/roleConfig'

function UserSidebarLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const nombre = user?.full_name || user?.name || 'Usuario'
  const email = (user?.email || '').toLowerCase() || '—'

  const isActive = (path) => location.pathname === path

  return (
    <>
      <EnergyBackground />
      <main className="admin-layout user-shell" style={{ gridTemplateColumns: '260px 1fr', gap: '16px' }}>
        <aside className="gu-sidebar" style={{ background: 'rgba(11, 48, 102, 0.92)', borderColor: 'rgba(0, 229, 255, 0.18)' }}>
          <div className="gu-sidebar-brand brand" style={{ color: '#eef6ff' }}>
            <span className="brand-mark">SC</span>
            <div>
              <strong>Mi Centro</strong>
              <small>Panel usuario</small>
            </div>
          </div>

          <div className="gu-admin-info" style={{ color: '#eef6ff' }}>
            <div className="gu-admin-avatar">👤</div>
            <div>
              <strong>{capitalizar(nombre)}</strong>
              <br />
              <small>{email}</small>
            </div>
          </div>

          <nav className="gu-nav">
            <Link className={`gu-nav-link ${isActive('/user/dashboard') ? 'active' : ''}`} to="/user/dashboard">
              <span className="gu-nav-icon">🏠</span>
              <span>Dashboard</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/user/clases') ? 'active' : ''}`} to="/user/clases">
              <span className="gu-nav-icon">📚</span>
              <span>Clases</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/user/reservas') ? 'active' : ''}`} to="/user/reservas">
              <span className="gu-nav-icon">📅</span>
              <span>Mis Reservas</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/user/progreso') ? 'active' : ''}`} to="/user/progreso">
              <span className="gu-nav-icon">📈</span>
              <span>Mi Progreso</span>
            </Link>
            <Link className={`gu-nav-link ${isActive('/user/perfil') ? 'active' : ''}`} to="/user/perfil">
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
          <div className="gu-topbar" style={{ background: 'rgba(11, 48, 102, 0.92)', borderColor: 'rgba(0, 229, 255, 0.18)' }}>
            <div>
              <div className="gu-topbar-titulo" style={{ color: '#eef6ff' }}>Usuario</div>
            </div>
            <div className="gu-topbar-user">
              <div>
                <div className="gu-topbar-nombre" style={{ color: '#eef6ff' }}>{capitalizar(nombre)}</div>
                <div className="gu-topbar-email" style={{ color: '#eef6ff' }}>{email}</div>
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

export default UserSidebarLayout
