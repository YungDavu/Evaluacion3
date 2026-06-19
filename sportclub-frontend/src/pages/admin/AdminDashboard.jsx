import { Link } from 'react-router-dom'

function AdminDashboard() {
  return (
    <>
      <h2 className="page-title">Panel de control con energía y foco</h2>
      <p className="page-subtitle">Se mantiene la lógica del proyecto, pero con una estética más potente y moderna.</p>

      <section id="estadisticas" className="stats-grid">
        <article className="stat-card"><h3>Usuarios Activos</h3><div className="stat-value">—</div></article>
        <article className="stat-card"><h3>Total Clases</h3><div className="stat-value">48</div></article>
        <article className="stat-card"><h3>Clases del Día</h3><div className="stat-value">12</div></article>
      </section>

      <section className="dashboard-grid">
        <article className="card">
          <h3>Gestión de usuarios</h3>
          <p>Administra usuarios, coach y administradores desde un módulo dedicado con vista renovada.</p>
          <div style={{ marginTop: 18 }}>
            <Link to="/admin/usuarios" className="btn btn-primary">Ir a Gestión de Usuarios</Link>
          </div>
        </article>

        <article className="card full-span">
          <h3>Estadísticas del sistema</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="avatar-sm">👤</span></td>
                  <td>Cargando usuarios...</td>
                  <td>—</td>
                  <td><span className="badge badge-user">Pendiente</span></td>
                  <td><Link to="/admin/usuarios" className="btn btn-outline">Ver</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="reportes" className="card">
          <h3>Reportes generales</h3>
          <ul className="list-clean">
            <li className="mini-card">Informe mensual <strong>Descargar</strong></li>
            <li className="mini-card">Abril (mes actual) <strong>Descargar</strong></li>
          </ul>
        </article>

        <article id="configuracion" className="card">
          <h3>Configuración</h3>
          <p>Espacio reservado para ajustes del sistema y futuras opciones administrativas.</p>
        </article>
      </section>
    </>
  )
}

export default AdminDashboard
