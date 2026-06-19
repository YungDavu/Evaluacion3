import { Link } from 'react-router-dom'
import EnergyBackground from '../components/EnergyBackground'

// Envoltorio visual común a las pantallas de autenticación.
// Cada página (Login, Register, Recover) le pasa su propio contenido
// de la columna izquierda (aside) y del formulario (children).
function AuthLayout({ asideTitle, asideText, benefits = [], children }) {
  return (
    <>
      <EnergyBackground />
      <main className="auth-shell">
        <section className="auth-card glass-panel">
          <aside className="auth-side">
            <Link to="/" className="brand">
              <span className="brand-mark">SC</span>
              <div>
                <strong>SportClub</strong>
                <small>Entrena con ritmo</small>
              </div>
            </Link>
            <h1>{asideTitle}</h1>
            <p>{asideText}</p>
            <ul className="auth-benefits">
              {benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </aside>

          <div className="auth-form-wrap">{children}</div>
        </section>
      </main>
    </>
  )
}

export default AuthLayout
