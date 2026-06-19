import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function Reportes() {
  const { logout } = useAuth()

  const [reportes, setReportes] = useState({
    usuariosTotal: 45,
    usuariosActivos: 32,
    deportesTotal: 4,
    equiposTotal: 8,
    entrenamientosEstesMes: 12,
    asistenciaPromedio: 85,
    estadisticas: [
      { deporte: 'Fútbol', equipos: 2, jugadores: 22, asistencia: 90 },
      { deporte: 'Basquetbol', equipos: 2, jugadores: 24, asistencia: 88 },
      { deporte: 'Tenis', equipos: 2, jugadores: 8, asistencia: 92 },
      { deporte: 'Natación', equipos: 2, jugadores: 20, asistencia: 78 }
    ]
  })

  const [cargando, setCargando] = useState(false)

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Reportes y Estadísticas</h2>
          <p className="gu-modulo-subtitulo">Visualiza el desempeño general del club</p>
        </div>
      </div>

      {/* Tarjetas de resumen */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Usuarios</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f6ecff' }}>{reportes.usuariosTotal}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>
            {reportes.usuariosActivos} activos
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Deportes</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f6ecff' }}>{reportes.deportesTotal}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>
            Disciplinas disponibles
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Equipos</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f6ecff' }}>{reportes.equiposTotal}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>
            Equipos activos
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Entrenamientos</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f6ecff' }}>{reportes.entrenamientosEstesMes}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>
            Este mes
          </div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Asistencia Promedio</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#f6ecff' }}>{reportes.asistenciaPromedio}%</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>
            General
          </div>
        </div>
      </div>

      {/* Tabla de estadísticas por deporte */}
      <div className="gu-card">
        <div style={{ padding: '20px 22px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f6ecff', margin: '0' }}>
            Estadísticas por Deporte
          </h3>
        </div>

        {cargando && <div className="gu-estado-carga">Cargando reportes...</div>}

        {!cargando && reportes.estadisticas.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Deporte</th>
                <th>Equipos</th>
                <th>Jugadores</th>
                <th>Asistencia</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {reportes.estadisticas.map((stat, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: '600' }}>{stat.deporte}</td>
                  <td>{stat.equipos}</td>
                  <td>{stat.jugadores}</td>
                  <td>{stat.asistencia}%</td>
                  <td>
                    <span className="gu-badge" style={{
                      background: stat.asistencia >= 85 ? 'rgba(125,255,93,.12)' : 'rgba(255,193,7,.12)',
                      color: stat.asistencia >= 85 ? '#d0ffc1' : '#ffe57f'
                    }}>
                      {stat.asistencia >= 85 ? '✓ Excelente' : '⚠ Bueno'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!cargando && reportes.estadisticas.length === 0 && (
          <div className="gu-sin-resultados">No hay datos disponibles</div>
        )}
      </div>

      {/* Información adicional */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            📊 Resumen General
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Tasa de actividad: {reportes.asistenciaPromedio}%
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Usuarios registrados: {reportes.usuariosTotal}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Disciplinas: {reportes.deportesTotal}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Equipos operativos: {reportes.equiposTotal}
            </li>
          </ul>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            📅 Próximas Acciones
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Revisar asistencia mensual
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Actualizar entrenamientos
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Validar datos de equipos
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Generar reportes mensuales
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Reportes
