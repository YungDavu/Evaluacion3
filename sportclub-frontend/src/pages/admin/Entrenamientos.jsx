import { useEffect, useMemo, useState } from 'react'
import Modal from '../../components/Modal'
import FormField from '../../components/FormField'
import { useAuth } from '../../context/AuthContext'

const initialFormEntrenamiento = {
  equipo: '',
  fecha: '',
  hora: '',
  duracion: '',
  lugar: '',
  descripcion: ''
}

function Entrenamientos() {
  const { logout } = useAuth()

  const [entrenamientos, setEntrenamientos] = useState([
    { id: 1, equipo: 'Equipo A - Fútbol', fecha: '2026-06-20', hora: '10:00', duracion: '90', lugar: 'Cancha 1', descripcion: 'Entrenamiento de técnica' },
    { id: 2, equipo: 'Equipo B - Basquetbol', fecha: '2026-06-21', hora: '14:00', duracion: '60', lugar: 'Cancha 2', descripcion: 'Entrenamiento de táctica' }
  ])
  const [cargando, setCargando] = useState(false)
  const [errorCarga, setErrorCarga] = useState('')
  const [busqueda, setBusqueda] = useState('')

  const [modalAbierto, setModalAbierto] = useState(false)
  const [modoEdicion, setModoEdicion] = useState(false)
  const [entrenamientoEditandoId, setEntrenamientoEditandoId] = useState(null)
  const [formEntrenamiento, setFormEntrenamiento] = useState(initialFormEntrenamiento)
  const [erroresForm, setErroresForm] = useState({})
  const [exitoForm, setExitoForm] = useState('')
  const [errorForm, setErrorForm] = useState('')
  const [guardando, setGuardando] = useState(false)

  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false)
  const [entrenamientoAEliminar, setEntrenamientoAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)

  const entrenamientosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return entrenamientos
    return entrenamientos.filter((e) => {
      const equipo = (e.equipo || '').toLowerCase()
      const lugar = (e.lugar || '').toLowerCase()
      const descripcion = (e.descripcion || '').toLowerCase()
      return equipo.includes(q) || lugar.includes(q) || descripcion.includes(q)
    })
  }, [entrenamientos, busqueda])

  function update(field) {
    return (e) => setFormEntrenamiento((prev) => ({ ...prev, [field]: e.target.value }))
  }

  function abrirModalNuevo() {
    setModoEdicion(false)
    setEntrenamientoEditandoId(null)
    setFormEntrenamiento(initialFormEntrenamiento)
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
    setModalAbierto(true)
  }

  function abrirModalEditar(entrenamiento) {
    setModoEdicion(true)
    setEntrenamientoEditandoId(entrenamiento.id)
    setFormEntrenamiento({
      equipo: entrenamiento.equipo || '',
      fecha: entrenamiento.fecha || '',
      hora: entrenamiento.hora || '',
      duracion: entrenamiento.duracion || '',
      lugar: entrenamiento.lugar || '',
      descripcion: entrenamiento.descripcion || ''
    })
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
    setModalAbierto(true)
  }

  function cerrarModal() {
    setModalAbierto(false)
    setModoEdicion(false)
    setEntrenamientoEditandoId(null)
    setFormEntrenamiento(initialFormEntrenamiento)
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
  }

  function validarForm() {
    const errores = {}
    if (!formEntrenamiento.equipo.trim()) errores.equipo = 'El equipo es requerido'
    if (!formEntrenamiento.fecha.trim()) errores.fecha = 'La fecha es requerida'
    if (!formEntrenamiento.hora.trim()) errores.hora = 'La hora es requerida'
    if (!formEntrenamiento.duracion || formEntrenamiento.duracion <= 0) errores.duracion = 'La duración debe ser mayor a 0'
    if (!formEntrenamiento.lugar.trim()) errores.lugar = 'El lugar es requerido'
    return errores
  }

  async function handleGuardar() {
    const errores = validarForm()
    if (Object.keys(errores).length > 0) {
      setErroresForm(errores)
      return
    }

    setGuardando(true)
    setErrorForm('')
    setExitoForm('')

    try {
      if (modoEdicion) {
        setEntrenamientos((prev) =>
          prev.map((e) =>
            e.id === entrenamientoEditandoId ? { ...e, ...formEntrenamiento, duracion: parseInt(formEntrenamiento.duracion) } : e
          )
        )
        setExitoForm('Entrenamiento actualizado exitosamente')
      } else {
        const nuevoId = Math.max(...entrenamientos.map((e) => e.id), 0) + 1
        setEntrenamientos((prev) => [...prev, { id: nuevoId, ...formEntrenamiento, duracion: parseInt(formEntrenamiento.duracion) }])
        setExitoForm('Entrenamiento creado exitosamente')
      }

      setTimeout(cerrarModal, 1400)
    } catch (error) {
      console.error('[Entrenamientos] Error guardando:', error)
      setErrorForm('Error al guardar el entrenamiento')
    } finally {
      setGuardando(false)
    }
  }

  function abrirModalEliminar(entrenamiento) {
    setEntrenamientoAEliminar(entrenamiento)
    setModalEliminarAbierto(true)
  }

  async function handleEliminar() {
    setEliminando(true)
    try {
      setEntrenamientos((prev) => prev.filter((e) => e.id !== entrenamientoAEliminar.id))
      setModalEliminarAbierto(false)
      setEntrenamientoAEliminar(null)
    } catch (error) {
      console.error('[Entrenamientos] Error eliminando:', error)
    } finally {
      setEliminando(false)
    }
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Gestión de Entrenamientos</h2>
          <p className="gu-modulo-subtitulo">Planifica y administra los entrenamientos del club</p>
        </div>
        <div className="gu-header-acciones">
          <button className="gu-btn-nuevo" onClick={abrirModalNuevo}>
            ➕ Nuevo Entrenamiento
          </button>
        </div>
      </div>

      <div className="gu-card">
        <div className="gu-tabla-header">
          <input
            type="text"
            className="gu-buscador"
            placeholder="Buscar por equipo, lugar o descripción..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {cargando && <div className="gu-estado-carga">Cargando entrenamientos...</div>}
        {errorCarga && <div className="gu-estado-error">{errorCarga}</div>}
        {!cargando && !errorCarga && entrenamientosFiltrados.length === 0 && (
          <div className="gu-sin-resultados">No hay entrenamientos registrados</div>
        )}

        {!cargando && !errorCarga && entrenamientosFiltrados.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Duración (min)</th>
                <th>Lugar</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {entrenamientosFiltrados.map((entrenamiento) => (
                <tr key={entrenamiento.id}>
                  <td>{entrenamiento.equipo}</td>
                  <td>{entrenamiento.fecha}</td>
                  <td>{entrenamiento.hora}</td>
                  <td>{entrenamiento.duracion}</td>
                  <td>{entrenamiento.lugar}</td>
                  <td>{entrenamiento.descripcion}</td>
                  <td>
                    <div className="gu-acciones">
                      <button
                        className="gu-btn-editar"
                        onClick={() => abrirModalEditar(entrenamiento)}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="gu-btn-eliminar"
                        onClick={() => abrirModalEliminar(entrenamiento)}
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
              <h3>{modoEdicion ? 'Editar Entrenamiento' : 'Nuevo Entrenamiento'}</h3>
              <button
                onClick={cerrarModal}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            <div className="gu-modal-body">
              {exitoForm && <div className="gu-exito">{exitoForm}</div>}
              {errorForm && <div className="gu-error-general">{errorForm}</div>}

              <FormField
                label="Equipo"
                type="text"
                value={formEntrenamiento.equipo}
                onChange={update('equipo')}
                error={erroresForm.equipo}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 14px' }}>
                <FormField
                  label="Fecha"
                  type="date"
                  value={formEntrenamiento.fecha}
                  onChange={update('fecha')}
                  error={erroresForm.fecha}
                />

                <FormField
                  label="Hora"
                  type="time"
                  value={formEntrenamiento.hora}
                  onChange={update('hora')}
                  error={erroresForm.hora}
                />
              </div>

              <FormField
                label="Duración (minutos)"
                type="number"
                value={formEntrenamiento.duracion}
                onChange={update('duracion')}
                error={erroresForm.duracion}
              />

              <FormField
                label="Lugar"
                type="text"
                value={formEntrenamiento.lugar}
                onChange={update('lugar')}
                error={erroresForm.lugar}
              />

              <FormField
                label="Descripción"
                type="text"
                value={formEntrenamiento.descripcion}
                onChange={update('descripcion')}
              />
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

      {/* Modal Eliminar */}
      {modalEliminarAbierto && (
        <div className="gu-modal-overlay">
          <div className="gu-modal gu-modal-sm">
            <div className="gu-modal-header">
              <h3>Eliminar Entrenamiento</h3>
              <button
                onClick={() => setModalEliminarAbierto(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            <div className="gu-modal-body">
              <p style={{ marginBottom: '16px' }}>
                ¿Está seguro que desea eliminar este entrenamiento del <strong>{entrenamientoAEliminar?.equipo}</strong>?
              </p>
              <div className="gu-error-general">Esta acción no se puede deshacer.</div>
            </div>

            <div className="gu-modal-footer">
              <button
                className="gu-btn-cancelar"
                onClick={() => setModalEliminarAbierto(false)}
                disabled={eliminando}
              >
                Cancelar
              </button>
              <button
                className="gu-btn-eliminar-confirm"
                onClick={handleEliminar}
                disabled={eliminando}
              >
                {eliminando ? '⏳ Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Entrenamientos
