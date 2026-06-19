import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function Clases() {
  const { user } = useAuth()

  const [clases, setClases] = useState([
    { id: 1, nombre: 'Spinning', deporte: 'Cardio', horario: 'Lunes 18:00', duracion: 60, coach: 'Juan García', capacidad: 20, inscritos: 15, dificultad: 'Intermedio' },
    { id: 2, nombre: 'CrossFit', deporte: 'Fuerza', horario: 'Miércoles 10:00', duracion: 90, coach: 'Carlos Rodríguez', capacidad: 15, inscritos: 14, dificultad: 'Avanzado' },
    { id: 3, nombre: 'Yoga Funcional', deporte: 'Flexibilidad', horario: 'Viernes 19:30', duracion: 60, coach: 'Ana Martínez', capacidad: 25, inscritos: 18, dificultad: 'Principiante' },
    { id: 4, nombre: 'Boxeo', deporte: 'Combate', horario: 'Sábado 10:00', duracion: 75, coach: 'Miguel Torres', capacidad: 12, inscritos: 10, dificultad: 'Intermedio' },
    { id: 5, nombre: 'HIIT', deporte: 'Cardio', horario: 'Jueves 10:00', duracion: 45, coach: 'Laura Fernández', capacidad: 20, inscritos: 16, dificultad: 'Avanzado' },
    { id: 6, nombre: 'Pilates', deporte: 'Core', horario: 'Martes 09:00', duracion: 55, coach: 'Isabel López', capacidad: 18, inscritos: 12, dificultad: 'Principiante' }
  ])
  const [cargando, setCargando] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [filtroDificultad, setFiltroDificultad] = useState('todos')

  const clasesFiltradas = useMemo(() => {
    let resultado = clases
    
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase()
      resultado = resultado.filter((c) => 
        c.nombre.toLowerCase().includes(q) || 
        c.deporte.toLowerCase().includes(q) ||
        c.coach.toLowerCase().includes(q)
      )
    }

    if (filtroDificultad !== 'todos') {
      resultado = resultado.filter((c) => c.dificultad === filtroDificultad)
    }

    return resultado
  }, [clases, busqueda, filtroDificultad])

  function reservarClase(id) {
    alert(`¡Reserva confirmada para la clase ${id}!`)
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Clases Disponibles</h2>
          <p className="gu-modulo-subtitulo">Explora y reserva las clases que te interesan</p>
        </div>
      </div>

      <div className="gu-card">
        <div className="gu-tabla-header">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="gu-buscador"
              placeholder="Buscar por nombre, deporte o coach..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{ minWidth: '250px' }}
            />
            <select
              value={filtroDificultad}
              onChange={(e) => setFiltroDificultad(e.target.value)}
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
              <option value="todos">Todos los niveles</option>
              <option value="Principiante">Principiante</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Avanzado">Avanzado</option>
            </select>
          </div>
        </div>

        {cargando && <div className="gu-estado-carga">Cargando clases...</div>}
        {!cargando && clasesFiltradas.length === 0 && (
          <div className="gu-sin-resultados">No hay clases disponibles</div>
        )}

        {!cargando && clasesFiltradas.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Clase</th>
                <th>Deporte</th>
                <th>Horario</th>
                <th>Coach</th>
                <th>Duracion</th>
                <th>Inscritos</th>
                <th>Dificultad</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {clasesFiltradas.map((clase) => (
                <tr key={clase.id}>
                  <td style={{ fontWeight: '600' }}>{clase.nombre}</td>
                  <td>{clase.deporte}</td>
                  <td>{clase.horario}</td>
                  <td>{clase.coach}</td>
                  <td>{clase.duracion} min</td>
                  <td>
                    <span style={{
                      background: 'rgba(0,229,255,.12)',
                      color: '#9eeeff',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '0.9rem'
                    }}>
                      {clase.inscritos}/{clase.capacidad}
                    </span>
                  </td>
                  <td>
                    <span className="gu-badge" style={{
                      background: clase.dificultad === 'Principiante' ? 'rgba(125,255,93,.12)' : 
                                  clase.dificultad === 'Intermedio' ? 'rgba(0,229,255,.12)' : 
                                  'rgba(255,77,109,.14)',
                      color: clase.dificultad === 'Principiante' ? '#d0ffc1' : 
                             clase.dificultad === 'Intermedio' ? '#9eeeff' : 
                             '#ffc2cc'
                    }}>
                      {clase.dificultad}
                    </span>
                  </td>
                  <td>
                    <button
                      className="gu-btn-nuevo"
                      onClick={() => reservarClase(clase.id)}
                      style={{ fontSize: '0.85rem', padding: '8px 12px' }}
                    >
                      📝 Reservar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Información adicional */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            💡 Consejos
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Comienza con clases de nivel Principiante
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Reserva con anticipación para garantizar tu lugar
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Asiste 3 veces por semana para mejores resultados
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Consulta con tu coach sobre técnica y objetivos
            </li>
          </ul>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            📊 Información
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Total de clases disponibles: {clases.length}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Clases filtradas: {clasesFiltradas.length}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Cupos disponibles totales: {clases.reduce((sum, c) => sum + (c.capacidad - c.inscritos), 0)}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Ocupación promedio: {Math.round((clases.reduce((sum, c) => sum + c.inscritos, 0) / clases.length / clases.reduce((sum, c) => sum + c.capacidad, 0) * 100))}%
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Clases
