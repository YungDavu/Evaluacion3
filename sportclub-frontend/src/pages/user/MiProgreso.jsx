import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

function MiProgreso() {
  const { user } = useAuth()

  const [progreso, setProgreso] = useState({
    sesionesCompletadas: 24,
    sesionesObjetivo: 30,
    diasConsecutivos: 12,
    caloriasBurnadas: 8450,
    pesoActual: 72,
    pesoInicial: 85,
    musculatura: 42,
    flexibilidad: 65,
    resistencia: 78,
    fuerza: 55
  })

  const [cargando, setCargando] = useState(false)

  const porcentajeSesiones = Math.round((progreso.sesionesCompletadas / progreso.sesionesObjetivo) * 100)
  const porcentajePeso = Math.round((1 - (progreso.pesoActual / progreso.pesoInicial)) * 100)
  const pesoRestante = progreso.pesoInicial - progreso.pesoActual

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Mi Progreso</h2>
          <p className="gu-modulo-subtitulo">Monitorea tu avance y alcanza tus metas</p>
        </div>
      </div>

      {/* Tarjetas de resumen principales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Sesiones Completadas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#9eeeff', marginBottom: '8px' }}>
            {progreso.sesionesCompletadas}/{progreso.sesionesObjetivo}
          </div>
          <div style={{
            background: 'rgba(0,0,0,.3)',
            borderRadius: '8px',
            height: '8px',
            overflow: 'hidden',
            marginBottom: '8px'
          }}>
            <div style={{
              background: '#9eeeff',
              height: '100%',
              width: `${porcentajeSesiones}%`,
              transition: 'width 0.3s ease'
            }} />
          </div>
          <div style={{ fontSize: '0.85rem', color: '#70809c' }}>{porcentajeSesiones}% completado</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Días Consecutivos</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>{progreso.diasConsecutivos}🔥</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>¡Mantén la racha!</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Calorías Quemadas</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ffe57f' }}>{progreso.caloriasBurnadas}</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>Este mes</div>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.9rem', color: '#a0b0d0', marginBottom: '8px' }}>Progreso de Peso</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d0ffc1' }}>-{pesoRestante}kg</div>
          <div style={{ fontSize: '0.85rem', color: '#70809c', marginTop: '8px' }}>De {progreso.pesoInicial}kg a {progreso.pesoActual}kg</div>
        </div>
      </div>

      {/* Estadísticas físicas */}
      <div className="gu-card">
        <div style={{ padding: '20px 22px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f6ecff', margin: '0' }}>
            📊 Estadísticas Físicas
          </h3>
        </div>

        <div style={{ padding: '20px 22px' }}>
          {[
            { nombre: 'Musculatura', valor: progreso.musculatura, color: '#d0ffc1' },
            { nombre: 'Flexibilidad', valor: progreso.flexibilidad, color: '#9eeeff' },
            { nombre: 'Resistencia', valor: progreso.resistencia, color: '#ffe57f' },
            { nombre: 'Fuerza', valor: progreso.fuerza, color: '#ffc2cc' }
          ].map((stat, index) => (
            <div key={index} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#f6ecff', fontWeight: '600' }}>{stat.nombre}</span>
                <span style={{ color: stat.color, fontWeight: '700' }}>{stat.valor}%</span>
              </div>
              <div style={{
                background: 'rgba(0,0,0,.3)',
                borderRadius: '8px',
                height: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  background: stat.color,
                  height: '100%',
                  width: `${stat.valor}%`,
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Información complementaria */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            🎯 Tus Objetivos
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              ✓ Alcanzar 30 sesiones mensuales
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              ✓ Perder 15kg este año
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              ✓ Mejorar resistencia cardiovascular
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              ✓ Aumentar flexibilidad a 80%
            </li>
          </ul>
        </div>

        <div className="gu-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#f6ecff', marginTop: '0' }}>
            💪 Logros Recientes
          </h3>
          <ul style={{ listStyle: 'none', padding: '0', margin: '12px 0 0' }}>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              🏅 Semana activa: {progreso.diasConsecutivos} días
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              🏅 {porcentajeSesiones}% de meta mensual alcanzada
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              🏅 {pesoRestante}kg reducidos desde inicio
            </li>
            <li style={{ padding: '8px 0', color: '#c9b3e8', fontSize: '0.95rem' }}>
              🏅 Resistencia mejorada 78%
            </li>
          </ul>
        </div>
      </div>

      {/* Historial de actividad */}
      <div className="gu-card" style={{ marginTop: '24px' }}>
        <div style={{ padding: '20px 22px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f6ecff', margin: '0' }}>
            📅 Historial de Actividad
          </h3>
        </div>

        <div style={{ padding: '20px 22px' }}>
          <div style={{ display: 'grid', gap: '12px' }}>
            {[
              { fecha: 'Hoy', actividad: 'Spinning - 60 min', calorias: 450 },
              { fecha: 'Ayer', actividad: 'Yoga Funcional - 60 min', calorias: 280 },
              { fecha: 'Hace 2 días', actividad: 'CrossFit - 90 min', calorias: 620 },
              { fecha: 'Hace 3 días', actividad: 'HIIT - 45 min', calorias: 380 },
              { fecha: 'Hace 4 días', actividad: 'Pilates - 55 min', calorias: 220 }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                background: 'rgba(0,229,255,.08)',
                borderRadius: '10px',
                borderLeft: '3px solid #9eeeff'
              }}>
                <div>
                  <div style={{ fontSize: '0.85rem', color: '#a0b0d0' }}>{item.fecha}</div>
                  <div style={{ color: '#f6ecff', fontWeight: '600' }}>{item.actividad}</div>
                </div>
                <div style={{ color: '#ffe57f', fontWeight: '700' }}>+{item.calorias} cal</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MiProgreso
