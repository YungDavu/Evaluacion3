import { Link, Outlet } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'
import { useAuth } from '../context/AuthContext'
import { ROLE_CONFIG } from '../utils/roleConfig'

function UserLayout() {
  const { logout } = useAuth()
  const config = ROLE_CONFIG.user

  return (
    <>
      <EnergyBackground />
      <main className="dashboard-shell user-shell">
        <section className="dash-topbar glass-panel">
          <div className="brand">
            <span className="brand-mark">SC</span>
            <div className="topbar-title">
              <h1>DASHBOARD USUARIO</h1>
              <p>Tu espacio para entrenar, reservar y avanzar</p>
            </div>
          </div>
          <div className="topbar-actions">
            <Link to={config.perfil} className="btn btn-outline">Editar Perfil</Link>
            <Link to="/" className="btn btn-danger" onClick={logout}>Cerrar Sesión</Link>
          </div>
        </section>

        <section className="dash-nav-row glass-panel">
          <ul className="nav-links">
            {config.navLinks.map((link) => (
              <li key={link.to}>
                <Link className={link.to === config.dashboard ? 'active' : ''} to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="eyebrow">Bienvenido, deportista</span>
        </section>

        <Outlet />
      </main>
    </>
  )
}

export default UserLayout
