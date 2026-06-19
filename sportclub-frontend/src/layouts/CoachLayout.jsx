import { Link, Outlet } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'
import { useAuth } from '../context/AuthContext'
import { ROLE_CONFIG } from '../utils/roleConfig'

function CoachLayout() {
  const { logout } = useAuth()
  const config = ROLE_CONFIG.coach

  return (
    <>
      <EnergyBackground />
      <main className="coach-shell">
        <section className="dash-topbar glass-panel">
          <div className="brand">
            <span className="brand-mark">SC</span>
            <div className="topbar-title">
              <h1>DASHBOARD COACH</h1>
              <p>Control de alumnos, clases y rendimiento</p>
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
          <span className="eyebrow">Panel de entrenador</span>
        </section>

        <Outlet />
      </main>
    </>
  )
}

export default CoachLayout
