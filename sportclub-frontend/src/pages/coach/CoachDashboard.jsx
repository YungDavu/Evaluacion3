import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { capitalizar } from '../../utils/roleConfig'

function CoachDashboard() {
  const { user } = useAuth()
  const nombre = capitalizar(user?.full_name || user?.name || '[Nombre]')

  return (
    <>
      <div
        className="coach-live-card glass-panel"
        style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}
      >
        <div>
          <h3>Clase en curso: Spinning (18:00)</h3>
          <p>Bienvenido, Coach <span>{nombre}</span></p>
        </div>
        <button className="btn btn-danger" type="button">Finalizar Clase</button>
      </div>

      <section className="dashboard-grid" style={{ marginTop: 18, gridTemplateColumns: '1fr 1.4fr' }}>
        <article id="alumnos" className="card">
          <h3>Mis alumnos (control de asistencia)</h3>
          <ul className="list-clean">
            <li className="mini-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="avatar-sm">👤</span>
                <div><strong>Carlos Gómez</strong><br /><small>Presente</small></div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-outline" type="button">📝</button>
                <button className="btn btn-success" type="button">✅</button>
              </div>
            </li>
            <li className="mini-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="avatar-sm">👤</span>
                <div><strong>Ana Ruiz</strong><br /><small>Pendiente</small></div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-outline" type="button">📝</button>
                <button className="btn btn-danger" type="button">❌</button>
              </div>
            </li>
          </ul>
          <div style={{ marginTop: 16 }}>
            <Link to="/coach/mis-alumnos" className="btn btn-primary">Ver todos mis alumnos</Link>
          </div>
        </article>

        <article id="horario" className="card">
          <h3>Mi horario (clases asignadas)</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Lunes</th>
                  <th>Martes</th>
                  <th>Miércoles</th>
                  <th>Jueves</th>
                  <th>Viernes</th>
                  <th>Gestión</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Spinning<br />18:00</td>
                  <td>--</td>
                  <td>Spinning<br />10:00</td>
                  <td>--</td>
                  <td>Boxeo<br />19:00</td>
                  <td><Link to="/coach/mi-horario" className="btn btn-outline">Ver horario</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </>
  )
}

export default CoachDashboard
