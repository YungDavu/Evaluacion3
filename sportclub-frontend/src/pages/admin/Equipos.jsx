import { useEffect, useMemo, useState } from 'react'
import Modal from '../../components/Modal'
import FormField from '../../components/FormField'
import { useAuth } from '../../context/AuthContext'

const initialFormEquipo = {
  nombre: '',
  deporte: '',
  entrenador: '',
  jugadores: ''
}

function Equipos() {
  const { logout } = useAuth()

  const [equipos, setEquipos] = useState([
    { id: 1, nombre: 'Equipo A - Fútbol', deporte: 'Fútbol', entrenador: 'Juan García', jugadores: 11 },
    { id: 2, nombre: 'Equipo B - Basquetbol', deporte: 'Basquetbol', entrenador: 'María López', jugadores: 12 },
    { id: 3, nombre: 'Equipo C - Tenis', deporte: 'Tenis', entrenador: 'Carlos Rodríguez', jugadores: 2 }
  ])
  const [cargando, setCargando] = useState(false)
  const [errorCarga, setErrorCarga] = useState('')
  const [busqueda, setBusqueda] = useState('')

  const [modalAbierto, setModalAbierto] = useState(false)
  const [modoEdicion, setModoEdicion] = useState(false)
  const [equipoEditandoId, setEquipoEditandoId] = useState(null)
  const [formEquipo, setFormEquipo] = useState(initialFormEquipo)
  const [erroresForm, setErroresForm] = useState({})
  const [exitoForm, setExitoForm] = useState('')
  const [errorForm, setErrorForm] = useState('')
  const [guardando, setGuardando] = useState(false)

  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false)
  const [equipoAEliminar, setEquipoAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)

  const equiposFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return equipos
    return equipos.filter((e) => {
      const nombre = (e.nombre || '').toLowerCase()
      const deporte = (e.deporte || '').toLowerCase()
      const entrenador = (e.entrenador || '').toLowerCase()
      return nombre.includes(q) || deporte.includes(q) || entrenador.includes(q)
    })
  }, [equipos, busqueda])

  function update(field) {
    return (e) => setFormEquipo((prev) => ({ ...prev, [field]: e.target.value }))
  }

  function abrirModalNuevo() {
    setModoEdicion(false)
    setEquipoEditandoId(null)
    setFormEquipo(initialFormEquipo)
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
    setModalAbierto(true)
  }

  function abrirModalEditar(equipo) {
    setModoEdicion(true)
    setEquipoEditandoId(equipo.id)
    setFormEquipo({
      nombre: equipo.nombre || '',
      deporte: equipo.deporte || '',
      entrenador: equipo.entrenador || '',
      jugadores: equipo.jugadores || ''
    })
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
    setModalAbierto(true)
  }

  function cerrarModal() {
    setModalAbierto(false)
    setModoEdicion(false)
    setEquipoEditandoId(null)
    setFormEquipo(initialFormEquipo)
    setErroresForm({})
    setExitoForm('')
    setErrorForm('')
  }

  function validarForm() {
    const errores = {}
    if (!formEquipo.nombre.trim()) errores.nombre = 'El nombre es requerido'
    if (!formEquipo.deporte.trim()) errores.deporte = 'El deporte es requerido'
    if (!formEquipo.entrenador.trim()) errores.entrenador = 'El entrenador es requerido'
    if (!formEquipo.jugadores || formEquipo.jugadores <= 0) errores.jugadores = 'El número de jugadores debe ser mayor a 0'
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
        setEquipos((prev) =>
          prev.map((e) =>
            e.id === equipoEditandoId ? { ...e, ...formEquipo, jugadores: parseInt(formEquipo.jugadores) } : e
          )
        )
        setExitoForm('Equipo actualizado exitosamente')
      } else {
        const nuevoId = Math.max(...equipos.map((e) => e.id), 0) + 1
        setEquipos((prev) => [...prev, { id: nuevoId, ...formEquipo, jugadores: parseInt(formEquipo.jugadores) }])
        setExitoForm('Equipo creado exitosamente')
      }

      setTimeout(cerrarModal, 1400)
    } catch (error) {
      console.error('[Equipos] Error guardando:', error)
      setErrorForm('Error al guardar el equipo')
    } finally {
      setGuardando(false)
    }
  }

  function abrirModalEliminar(equipo) {
    setEquipoAEliminar(equipo)
    setModalEliminarAbierto(true)
  }

  async function handleEliminar() {
    setEliminando(true)
    try {
      setEquipos((prev) => prev.filter((e) => e.id !== equipoAEliminar.id))
      setModalEliminarAbierto(false)
      setEquipoAEliminar(null)
    } catch (error) {
      console.error('[Equipos] Error eliminando:', error)
    } finally {
      setEliminando(false)
    }
  }

  return (
    <div className="gestion-body">
      <div className="gu-modulo-header">
        <div>
          <h2 className="gu-modulo-titulo">Gestión de Equipos</h2>
          <p className="gu-modulo-subtitulo">Administra los equipos del club</p>
        </div>
        <div className="gu-header-acciones">
          <button className="gu-btn-nuevo" onClick={abrirModalNuevo}>
            ➕ Nuevo Equipo
          </button>
        </div>
      </div>

      <div className="gu-card">
        <div className="gu-tabla-header">
          <input
            type="text"
            className="gu-buscador"
            placeholder="Buscar por nombre, deporte o entrenador..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {cargando && <div className="gu-estado-carga">Cargando equipos...</div>}
        {errorCarga && <div className="gu-estado-error">{errorCarga}</div>}
        {!cargando && !errorCarga && equiposFiltrados.length === 0 && (
          <div className="gu-sin-resultados">No hay equipos registrados</div>
        )}

        {!cargando && !errorCarga && equiposFiltrados.length > 0 && (
          <table className="gu-tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Deporte</th>
                <th>Entrenador</th>
                <th>Jugadores</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {equiposFiltrados.map((equipo) => (
                <tr key={equipo.id}>
                  <td>{equipo.nombre}</td>
                  <td>{equipo.deporte}</td>
                  <td>{equipo.entrenador}</td>
                  <td>{equipo.jugadores}</td>
                  <td>
                    <div className="gu-acciones">
                      <button
                        className="gu-btn-editar"
                        onClick={() => abrirModalEditar(equipo)}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        className="gu-btn-eliminar"
                        onClick={() => abrirModalEliminar(equipo)}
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
              <h3>{modoEdicion ? 'Editar Equipo' : 'Nuevo Equipo'}</h3>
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
                label="Nombre del equipo"
                type="text"
                value={formEquipo.nombre}
                onChange={update('nombre')}
                error={erroresForm.nombre}
              />

              <FormField
                label="Deporte"
                type="text"
                value={formEquipo.deporte}
                onChange={update('deporte')}
                error={erroresForm.deporte}
              />

              <FormField
                label="Entrenador"
                type="text"
                value={formEquipo.entrenador}
                onChange={update('entrenador')}
                error={erroresForm.entrenador}
              />

              <FormField
                label="Número de jugadores"
                type="number"
                value={formEquipo.jugadores}
                onChange={update('jugadores')}
                error={erroresForm.jugadores}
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
              <h3>Eliminar Equipo</h3>
              <button
                onClick={() => setModalEliminarAbierto(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            <div className="gu-modal-body">
              <p style={{ marginBottom: '16px' }}>
                ¿Está seguro que desea eliminar el equipo <strong>{equipoAEliminar?.nombre}</strong>?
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

export default Equipos
