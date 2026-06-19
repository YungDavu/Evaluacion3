import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function ReportesCoach() {
  const { user } = useAuth()

  const [reportes, setReportes] = useState({
    alumnosTotal: 45,
    clasesEstesMes: 12,
    asistenciaPromedio: 88,
    horasEnsenadas: 28,
    evaluacionPromedio: 4.5,
    estadisticas: [
      { deporte: 'Spinning', clases: 4, alumnos: 18, asistencia: 92 },
      { deporte: 'Boxeo', clases: 3, alumnos: 12, asistencia: 85 },
      { deporte: 'Natación', clases: 2, alumnos: 10, asistencia: 88 },
      { deporte: 'Yoga', clases: 3, alumnos: 15, asistencia: 90 }
    ]
  })

  const [cargando, setCargando] = useState(false)

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Reportes y Desempeño</h2>
          <p className="gu-modulo-subtitulo">Visualiza tu rendimiento y estadísticas</p>
        </div>
      </div>

      {/* Tarjetas de resumen */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Total de Alumnos</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff' }}>{reportes.alumnosTotal}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>Estudiantes activos</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Clases este mes</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>{reportes.clasesEstesMes}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>Programadas</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Asistencia Promedio</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffe57f' }}>{reportes.asistenciaPromedio}%</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>General</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Horas Enseñadas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff' }}>{reportes.horasEnsenadas}h</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>Este mes</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Evaluación Promedio</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>⭐ {reportes.evaluacionPromedio}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>De alumnos</div>
        </div>
      </div>

      {/* Estadísticas por deporte */}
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
                <th>Clases</th>
                <th>Alumnos</th>
                <th>Asistencia</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {reportes.estadisticas.map((stat, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: '600' }}>{stat.deporte}</td>
                  <td>{stat.clases}</td>
                  <td>{stat.alumnos}</td>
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
            📊 Resumen de Actividad
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Clases impartidas este mes: {reportes.clasesEstesMes}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Total de alumnos: {reportes.alumnosTotal}
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Horas totales de enseñanza: {reportes.horasEnsenadas}h
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Tasa de asistencia promedio: {reportes.asistenciaPromedio}%
            </li>
          </ul>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            🎯 Metas y Mejoras
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Aumentar asistencia a 95%
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Mantener evaluación superior a 4.5
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Agregar 2 nuevas clases
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              • Actualizar material pedagógico
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ReportesCoach
