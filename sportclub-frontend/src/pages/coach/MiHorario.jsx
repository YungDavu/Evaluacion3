import { useEffect, useState } from 'react'
import FormField from '../../components/FormField'
import { useAuth } from '../../context/AuthContext'

function MiHorario() {
  const { user } = useAuth()

  const [clases, setClases] = useState([
    { id: 1, dia: 'Lunes', hora: '18:00', duracion: 60, deporte: 'Spinning', sala: 'Sala 1', alumnos: 15 },
    { id: 2, dia: 'Miércoles', hora: '10:00', duracion: 60, deporte: 'Spinning', sala: 'Sala 1', alumnos: 12 },
    { id: 3, dia: 'Viernes', hora: '19:00', duracion: 90, deporte: 'Boxeo', sala: 'Ring 1', alumnos: 8 },
    { id: 4, dia: 'Martes', hora: '17:00', duracion: 75, deporte: 'Natación', sala: 'Piscina', alumnos: 10 }
  ])
  const [cargando, setCargando] = useState(false)

  const [modalAbierto, setModalAbierto] = useState(false)
  const [modoEdicion, setModoEdicion] = useState(false)
  const [claseEditandoId, setClaseEditandoId] = useState(null)
  const [formClase, setFormClase] = useState({
    dia: '',
    hora: '',
    duracion: '',
    deporte: '',
    sala: '',
    alumnos: ''
  })
  const [erroresForm, setErroresForm] = useState({})
  const [guardando, setGuardando] = useState(false)

  const diasOrdenados = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
  const clasesOrdenadas = [...clases].sort((a, b) => diasOrdenados.indexOf(a.dia) - diasOrdenados.indexOf(b.dia))

  function update(field) {
    return (e) => setFormClase((prev) => ({ ...prev, [field]: e.target.value }))
  }

  function abrirModalNuevo() {
    setModoEdicion(false)
    setClaseEditandoId(null)
    setFormClase({ dia: '', hora: '', duracion: '', deporte: '', sala: '', alumnos: '' })
    setErroresForm({})
    setModalAbierto(true)
  }

  function abrirModalEditar(clase) {
    setModoEdicion(true)
    setClaseEditandoId(clase.id)
    setFormClase({
      dia: clase.dia || '',
      hora: clase.hora || '',
      duracion: clase.duracion || '',
      deporte: clase.deporte || '',
      sala: clase.sala || '',
      alumnos: clase.alumnos || ''
    })
    setErroresForm({})
    setModalAbierto(true)
  }

  function cerrarModal() {
    setModalAbierto(false)
    setModoEdicion(false)
    setClaseEditandoId(null)
    setFormClase({ dia: '', hora: '', duracion: '', deporte: '', sala: '', alumnos: '' })
    setErroresForm({})
  }

  function validarForm() {
    const errores = {}
    if (!formClase.dia.trim()) errores.dia = 'El día es requerido'
    if (!formClase.hora.trim()) errores.hora = 'La hora es requerida'
    if (!formClase.duracion || formClase.duracion <= 0) errores.duracion = 'La duración debe ser mayor a 0'
    if (!formClase.deporte.trim()) errores.deporte = 'El deporte es requerido'
    if (!formClase.sala.trim()) errores.sala = 'La sala es requerida'
    return errores
  }

  async function handleGuardar() {
    const errores = validarForm()
    if (Object.keys(errores).length > 0) {
      setErroresForm(errores)
      return
    }

    setGuardando(true)

    try {
      if (modoEdicion) {
        setClases((prev) =>
          prev.map((c) =>
            c.id === claseEditandoId ? { ...c, ...formClase, duracion: parseInt(formClase.duracion), alumnos: parseInt(formClase.alumnos) } : c
          )
        )
      } else {
        const nuevoId = Math.max(...clases.map((c) => c.id), 0) + 1
        setClases((prev) => [...prev, { id: nuevoId, ...formClase, duracion: parseInt(formClase.duracion), alumnos: parseInt(formClase.alumnos) }])
      }

      setTimeout(cerrarModal, 1000)
    } catch (error) {
      console.error('[MiHorario] Error guardando:', error)
    } finally {
      setGuardando(false)
    }
  }

  function handleEliminar(id) {
    setClases((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Mi Horario</h2>
          <p className="gu-modulo-subtitulo">Gestiona tus clases y horarios</p>
        </div>
        <div className="gu-header-acciones">
          <button className="gu-btn-nuevo" onClick={abrirModalNuevo}>
            ➕ Nueva Clase
          </button>
        </div>
      </div>

      {/* Vista de horario por días */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {diasOrdenados.map((dia) => {
          const clasesDelDia = clasesOrdenadas.filter((c) => c.dia === dia)
          return (
            <div key={dia} className="gu-card" style={{ padding: '16px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#9eeeff', margin: '0 0 12px 0' }}>
                {dia}
              </h3>
              {clasesDelDia.length === 0 ? (
                <p style={{ color: '#a0b0d0', fontSize: '0.9rem', margin: '0' }}>Sin clases programadas</p>
              ) : (
                <div style={{ display: 'grid', gap: '10px' }}>
                  {clasesDelDia.map((clase) => (
                    <div
                      key={clase.id}
                      style={{
                        background: 'rgba(0,229,255,.08)',
                        border: '1px solid rgba(0,229,255,.15)',
                        borderRadius: '10px',
                        padding: '10px',
                        fontSize: '0.85rem'
                      }}
                    >
                      <div style={{ fontWeight: '600', color: '#f6ecff', marginBottom: '4px' }}>
                        {clase.deporte} • {clase.hora}
                      </div>
                      <div style={{ color: '#c9b3e8', fontSize: '0.8rem', marginBottom: '4px' }}>
                        {clase.duracion} min • {clase.sala}
                      </div>
                      <div style={{ color: '#a0b0d0', fontSize: '0.8rem' }}>
                        {clase.alumnos} alumnos
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Tabla de todas las clases */}
      <div className="gu-card">
        <div style={{ padding: '20px 22px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#f6ecff', margin: '0' }}>
            Todas tus clases
          </h3>
        </div>

        {cargando && <div className="gu-estado-carga">Cargando horario...</div>}
        {!cargando && clasesOrdenadas.length === 0 && (
          <div className="gu-sin-resultados">No hay clases programadas</div>
        )}

        {!cargando && clasesOrdenadas.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Día</th>
                <th>Hora</th>
                <th>Deporte</th>
                <th>Sala</th>
                <th>Duración</th>
                <th>Alumnos</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clasesOrdenadas.map((clase) => (
                <tr key={clase.id}>
                  <td style={{ fontWeight: '600' }}>{clase.dia}</td>
                  <td>{clase.hora}</td>
                  <td>{clase.deporte}</td>
                  <td>{clase.sala}</td>
                  <td>{clase.duracion} min</td>
                  <td>
                    <span style={{
                      background: 'rgba(0,229,255,.12)',
                      color: '#9eeeff',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '0.9rem'
                    }}>
                      {clase.alumnos}
                    </span>
                  </td>
                  <td>
                    <div className="gu-acciones">
                      <button
                        className="gu-btn-editar"
                        onClick={() => abrirModalEditar(clase)}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="gu-btn-eliminar"
                        onClick={() => handleEliminar(clase.id)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Nuevo/Editar */}
      {modalAbierto && (
        <div className="gu-modal-overlay">
          <div className="gu-modal">
            <div className="gu-modal-header">
              <h3>{modoEdicion ? 'Editar Clase' : 'Nueva Clase'}</h3>
              <button
                onClick={cerrarModal}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            <div className="gu-modal-body">
              <FormField
                label="Día"
                type="text"
                value={formClase.dia}
                onChange={update('dia')}
                error={erroresForm.dia}
                placeholder="Ej: Lunes, Martes..."
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 14px' }}>
                <FormField
                  label="Hora"
                  type="time"
                  value={formClase.hora}
                  onChange={update('hora')}
                  error={erroresForm.hora}
                />

                <FormField
                  label="Duración (minutos)"
                  type="number"
                  value={formClase.duracion}
                  onChange={update('duracion')}
                  error={erroresForm.duracion}
                />
              </div>

              <FormField
                label="Deporte"
                type="text"
                value={formClase.deporte}
                onChange={update('deporte')}
                error={erroresForm.deporte}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 14px' }}>
                <FormField
                  label="Sala"
                  type="text"
                  value={formClase.sala}
                  onChange={update('sala')}
                  error={erroresForm.sala}
                />

                <FormField
                  label="Número de alumnos"
                  type="number"
                  value={formClase.alumnos}
                  onChange={update('alumnos')}
                />
              </div>
            </div>

            <div className="gu-modal-footer">
              <button className="gu-btn-cancelar" onClick={cerrarModal} disabled={guardando}>
                Cancelar
              </button>
              <button
                className="gu-btn-guardar"
                onClick={handleGuardar}
                disabled={guardando}
              >
                {guardando ? '⏳ Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MiHorario
