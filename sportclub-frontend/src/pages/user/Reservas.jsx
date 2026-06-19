import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function Reservas() {
  const { user } = useAuth()

  const [reservas, setReservas] = useState([
    { id: 1, clase: 'Spinning', coach: 'Juan García', fecha: '2026-06-20', hora: '18:00', duracion: 60, estado: 'Confirmada', sala: 'Sala 1' },
    { id: 2, clase: 'Yoga Funcional', coach: 'Ana Martínez', fecha: '2026-06-22', hora: '19:30', duracion: 60, estado: 'Confirmada', sala: 'Sala 2' },
    { id: 3, clase: 'CrossFit', coach: 'Carlos Rodríguez', fecha: '2026-06-24', hora: '10:00', duracion: 90, estado: 'En espera', sala: 'Ring 1' },
    { id: 4, clase: 'HIIT', coach: 'Laura Fernández', fecha: '2026-06-19', hora: '10:00', duracion: 45, estado: 'Asistida', sala: 'Sala 3' }
  ])
  const [cargando, setCargando] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('todos')

  const reservasFiltradas = useMemo(() => {
    let resultado = reservas
    
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase()
      resultado = resultado.filter((r) => 
        r.clase.toLowerCase().includes(q) || 
        r.coach.toLowerCase().includes(q)
      )
    }

    if (filtroEstado !== 'todos') {
      resultado = resultado.filter((r) => r.estado === filtroEstado)
    }

    return resultado
  }, [reservas, busqueda, filtroEstado])

  function cancelarReserva(id) {
    if (window.confirm('¿Deseas cancelar esta reserva?')) {
      setReservas((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, estado: 'Cancelada' } : r
        )
      )
    }
  }

  function obtenerEstadoStyle(estado) {
    switch(estado) {
      case 'Confirmada':
        return { background: 'rgba(125,255,93,.12)', color: '#d0ffc1' }
      case 'En espera':
        return { background: 'rgba(255,193,7,.12)', color: '#ffe57f' }
      case 'Asistida':
        return { background: 'rgba(0,229,255,.12)', color: '#9eeeff' }
      case 'Cancelada':
        return { background: 'rgba(255,77,109,.14)', color: '#ffc2cc' }
      default:
        return { background: 'rgba(255,255,255,.08)', color: '#fff' }
    }
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Mis Reservas</h2>
          <p className="gu-modulo-subtitulo">Gestiona tus reservas de clases</p>
        </div>
      </div>

      <div className="gu-card">
        <div className="gu-tabla-header">
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="gu-buscador"
              placeholder="Buscar por clase o coach..."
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
              <option value="Confirmada">Confirmadas</option>
              <option value="En espera">En espera</option>
              <option value="Asistida">Asistidas</option>
              <option value="Cancelada">Canceladas</option>
            </select>
          </div>
        </div>

        {cargando && <div className="gu-estado-carga">Cargando reservas...</div>}
        {!cargando && reservasFiltradas.length === 0 && (
          <div className="gu-sin-resultados">No hay reservas registradas</div>
        )}

        {!cargando && reservasFiltradas.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Clase</th>
                <th>Coach</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Sala</th>
                <th>Duración</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservasFiltradas.map((reserva) => (
                <tr key={reserva.id}>
                  <td style={{ fontWeight: '600' }}>{reserva.clase}</td>
                  <td>{reserva.coach}</td>
                  <td>{reserva.fecha}</td>
                  <td>{reserva.hora}</td>
                  <td>{reserva.sala}</td>
                  <td>{reserva.duracion} min</td>
                  <td>
                    <span className="gu-badge" style={obtenerEstadoStyle(reserva.estado)}>
                      {reserva.estado}
                    </span>
                  </td>
                  <td>
                    <div className="gu-acciones">
                      {reserva.estado === 'Confirmada' && (
                        <button
                          className="gu-btn-eliminar"
                          onClick={() => cancelarReserva(reserva.id)}
                          style={{ fontSize: '0.85rem', padding: '8px 12px' }}
                        >
                          ✕ Cancelar
                        </button>
                      )}
                      {reserva.estado !== 'Confirmada' && (
                        <span style={{ color: '#a0b0d0', fontSize: '0.85rem' }}>
                          —
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Resumen de reservas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginTop: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Reservas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff' }}>{reservas.length}</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Confirmadas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>
            {reservas.filter((r) => r.estado === 'Confirmada').length}
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>En Espera</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffe57f' }}>
            {reservas.filter((r) => r.estado === 'En espera').length}
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Asistidas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff' }}>
            {reservas.filter((r) => r.estado === 'Asistida').length}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reservas
