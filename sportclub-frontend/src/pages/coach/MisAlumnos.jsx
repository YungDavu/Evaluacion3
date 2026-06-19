import { useEffect, useMemo, useState } from 'react'
import FormField from '../../components/FormField'
import { useAuth } from '../../context/AuthContext'

function MisAlumnos() {
  const { user } = useAuth()

  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: 'Carlos Gómez', email: 'carlos@example.com', deporte: 'Spinning', asistencia: 18, estado: 'Presente' },
    { id: 2, nombre: 'Ana Ruiz', email: 'ana@example.com', deporte: 'Spinning', asistencia: 15, estado: 'Pendiente' },
    { id: 3, nombre: 'Miguel Torres', email: 'miguel@example.com', deporte: 'Boxeo', asistencia: 20, estado: 'Activo' },
    { id: 4, nombre: 'Laura Fernández', email: 'laura@example.com', deporte: 'Spinning', asistencia: 22, estado: 'Activo' }
  ])
  const [cargando, setCargando] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('todos')

  const alumnosFiltrados = useMemo(() => {
    let resultado = alumnos
    
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase()
      resultado = resultado.filter((a) => 
        a.nombre.toLowerCase().includes(q) || 
        a.email.toLowerCase().includes(q) ||
        a.deporte.toLowerCase().includes(q)
      )
    }

    if (filtroEstado !== 'todos') {
      resultado = resultado.filter((a) => a.estado === filtroEstado)
    }

    return resultado
  }, [alumnos, busqueda, filtroEstado])

  function marcarAsistencia(id) {
    setAlumnos((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, estado: 'Presente', asistencia: a.asistencia + 1 } : a
      )
    )
  }

  function marcarAusencia(id) {
    setAlumnos((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, estado: 'Ausente' } : a
      )
    )
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Mis Alumnos</h2>
          <p className="gu-modulo-subtitulo">Control de asistencia y progreso de tus alumnos</p>
        </div>
      </div>

      <div className="gu-card">
        <div className="gu-tabla-header">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="gu-buscador"
              placeholder="Buscar por nombre, email o deporte..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{ minWidth: '250px' }}
            />
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{
                padding: '10px 14px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,.08)',
                border: '1px solid rgba(255,255,255,.12)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '0.95rem'
              }}
            >
              <option value="todos">Todos los estados</option>
              <option value="Activo">Activo</option>
              <option value="Presente">Presente</option>
              <option value="Ausente">Ausente</option>
              <option value="Pendiente">Pendiente</option>
            </select>
          </div>
        </div>

        {cargando && <div className="gu-estado-carga">Cargando alumnos...</div>}
        {!cargando && alumnosFiltrados.length === 0 && (
          <div className="gu-sin-resultados">No hay alumnos registrados</div>
        )}

        {!cargando && alumnosFiltrados.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Deporte</th>
                <th>Asistencias</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {alumnosFiltrados.map((alumno) => (
                <tr key={alumno.id}>
                  <td style={{ fontWeight: '600' }}>{alumno.nombre}</td>
                  <td>{alumno.email}</td>
                  <td>{alumno.deporte}</td>
                  <td>
                    <span style={{
                      background: 'rgba(0,229,255,.12)',
                      color: '#9eeeff',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '0.9rem'
                    }}>
                      {alumno.asistencia}
                    </span>
                  </td>
                  <td>
                    <span className="gu-badge" style={{
                      background: alumno.estado === 'Presente' ? 'rgba(125,255,93,.12)' : 
                                  alumno.estado === 'Ausente' ? 'rgba(255,77,109,.14)' : 
                                  'rgba(255,193,7,.12)',
                      color: alumno.estado === 'Presente' ? '#d0ffc1' : 
                             alumno.estado === 'Ausente' ? '#ffc2cc' : 
                             '#ffe57f'
                    }}>
                      {alumno.estado}
                    </span>
                  </td>
                  <td>
                    <div className="gu-acciones">
                      <button
                        className="gu-btn-editar"
                        onClick={() => marcarAsistencia(alumno.id)}
                        style={{ fontSize: '0.85rem', padding: '8px 12px' }}
                      >
                        ✅ Presente
                      </button>
                      <button
                        className="gu-btn-eliminar"
                        onClick={() => marcarAusencia(alumno.id)}
                        style={{ fontSize: '0.85rem', padding: '8px 12px' }}
                      >
                        ❌ Ausente
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Resumen de asistencia */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginTop: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Alumnos</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff' }}>{alumnos.length}</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Presentes Hoy</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>
            {alumnos.filter((a) => a.estado === 'Presente').length}
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Ausentes</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffc2cc' }}>
            {alumnos.filter((a) => a.estado === 'Ausente').length}
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Asist. Promedio</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffe57f' }}>
            {alumnos.length > 0 ? Math.round((alumnos.reduce((sum, a) => sum + a.asistencia, 0) / alumnos.length)) : 0}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MisAlumnos
