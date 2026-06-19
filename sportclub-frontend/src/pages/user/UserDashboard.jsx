import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { capitalizar } from '../../utils/roleConfig'

function UserDashboard() {
  const { user } = useAuth()
  const nombre = capitalizar(user?.full_name || user?.name || '')

  return (
    <>
      <h2 className="page-title">Sube el ritmo y entra en tu modo rendimiento</h2>
      <p className="page-subtitle">Un dashboard más deportivo, con bloques claros y energía visual.</p>

      <section className="dashboard-grid">
        <article className="card">
          <h3>Mi perfil</h3>
          <div className="mini-card">
            <div className="perfil-info" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div className="avatar">👤</div>
              <div className="datos">
                <p><strong>Nombre:</strong> {nombre || '—'}</p>
                <p>Email: {user?.email || '—'}</p>
              </div>
            </div>
            <div className="objetivos">
              <h4>Objetivos personales</h4>
              <ul>
                <li>Mejorar resistencia cardiovascular</li>
                <li>Ganar masa muscular</li>
                <li>Asistir 3 veces por semana</li>
              </ul>
            </div>
            <div style={{ marginTop: 14 }}>
              <Link className="btn btn-outline" to="/user/perfil">Ver perfil completo</Link>
            </div>
          </div>
        </article>

        <article id="progreso" className="card">
          <h3>Tu progreso general</h3>
          <div className="progress-wrap">
            <div className="progress-track">
              <div className="progress-bar-filled" style={{ width: '60%' }}></div>
            </div>
            <p>Completado: 6 de 10 sesiones inventadas</p>
            <div className="mini-card">⚡ Buen ritmo. Mantén la constancia para superar tu mejor marca.</div>
            <div style={{ marginTop: 14 }}>
              <Link className="btn btn-outline" to="/user/progreso">Ver progreso completo</Link>
            </div>
          </div>
        </article>

        <article id="reservas" className="card">
          <h3>Mis reservas próximas</h3>
          <ul className="list-clean">
            <li className="mini-card"><strong>CrossFit</strong><br /><span>Lunes · 18:00 hrs</span></li>
            <li className="mini-card"><strong>Spinning</strong><br /><span>Miércoles · 08:00 hrs</span></li>
            <li className="mini-card"><strong>Yoga Funcional</strong><br /><span>Viernes · 19:30 hrs</span></li>
          </ul>
          <div style={{ marginTop: 14 }}>
            <Link className="btn btn-outline" to="/user/reservas">Ver todas mis reservas</Link>
          </div>
        </article>

        <article id="clases" className="card full-span">
          <h3>Clases disponibles</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Clase</th>
                  <th>Horario</th>
                  <th>Clase</th>
                  <th>Horario</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Spinning</td>
                  <td>Lunes / 08:00 / 18:00</td>
                  <td>Boxeo</td>
                  <td>Sábado / 10:00</td>
                  <td><Link to="/user/clases" className="btn btn-outline">Ver</Link></td>
                </tr>
                <tr>
                  <td>CrossFit</td>
                  <td>Miércoles / 10:00 / 19:00</td>
                  <td>HIIT</td>
                  <td>Jueves / 10:00</td>
                  <td><Link to="/user/clases" className="btn btn-outline">Ver</Link></td>
                </tr>
                <tr>
                  <td>Yoga</td>
                  <td>Viernes / 19:30</td>
                  <td>Funcional</td>
                  <td>Martes / 09:00</td>
                  <td><Link to="/user/clases" className="btn btn-outline">Ver</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 18 }}>
            <Link className="btn btn-primary" to="/user/clases">Ver todas las clases</Link>
          </div>
        </article>
      </section>
    </>
  )
}

export default UserDashboard
