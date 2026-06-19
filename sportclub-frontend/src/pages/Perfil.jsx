import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'
import { getMe, updateMe, updatePassword } from '../services/authService'
import { ROLE_CONFIG, capitalizar, formatearFecha } from '../utils/roleConfig'

function Perfil() {
  const { user, updateUserData } = useAuth()
  const rol = user?.role || 'user'
  const config = ROLE_CONFIG[rol] || ROLE_CONFIG.user

  const [perfil, setPerfil] = useState(user)
  const [editando, setEditando] = useState(false)

  const [infoForm, setInfoForm] = useState({ nombre: '', fecha: '', deporte: '', metadata: '' })
  const [erroresInfo, setErroresInfo] = useState({})
  const [exitoInfo, setExitoInfo] = useState(false)
  const [errorInfo, setErrorInfo] = useState('')
  const [guardandoInfo, setGuardandoInfo] = useState(false)

  const [passForm, setPassForm] = useState({ actual: '', nueva: '', confirmar: '' })
  const [erroresPass, setErroresPass] = useState({})
  const [exitoPass, setExitoPass] = useState(false)
  const [errorPass, setErrorPass] = useState('')
  const [guardandoPass, setGuardandoPass] = useState(false)

  function llenarFormDesdePerfil(u) {
    const root = u || {}
    const profile = root.profile || root.data || {}

    const nombre = root.full_name || root.name || profile.full_name || profile.name || ''
    const fechaRaw = root.birth_date || root.fecha_nacimiento || profile.birth_date || profile.fecha_nacimiento || ''
    const fecha = (typeof fechaRaw === 'string' ? fechaRaw.split('T')[0] : '') || ''

    const meta = (root.metadata && typeof root.metadata === 'object')
      ? root.metadata
      : (root.otros && typeof root.otros === 'object')
      ? root.otros
      : (profile.metadata && typeof profile.metadata === 'object')
      ? profile.metadata
      : (profile.otros && typeof profile.otros === 'object')
      ? profile.otros
      : {}

    let deporteVal = ''
    if (Array.isArray(meta.sports) && meta.sports.length > 0) {
      deporteVal = meta.sports[0]?.name || meta.sports[0]
    } else if (meta.deporte) {
      deporteVal = meta.deporte
    } else if (root.sports && Array.isArray(root.sports) && root.sports.length > 0) {
      deporteVal = root.sports[0]?.name || root.sports[0]
    }

    const metadataText = meta.info_adicional || meta.otros || meta.additional_info || profile.info || ''

    setInfoForm({
      nombre,
      fecha,
      deporte: deporteVal || '',
      metadata: typeof metadataText === 'string' ? metadataText : JSON.stringify(metadataText)
    })
  }

  useEffect(() => {
    llenarFormDesdePerfil(user || {})

    getMe()
      .then((data) => {
        setPerfil(data)
        updateUserData(data)
        llenarFormDesdePerfil(data)
      })
      .catch(() => {
        // Si la API no responde, se mantienen los datos guardados localmente.
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const perfilRoot = perfil || {}
  const perfilProfile = perfilRoot.profile || perfilRoot.data || {}
  const meta = (perfilRoot.metadata && typeof perfilRoot.metadata === 'object')
    ? perfilRoot.metadata
    : (perfilRoot.otros && typeof perfilRoot.otros === 'object')
    ? perfilRoot.otros
    : (perfilProfile.metadata && typeof perfilProfile.metadata === 'object')
    ? perfilProfile.metadata
    : (perfilProfile.otros && typeof perfilProfile.otros === 'object')
    ? perfilProfile.otros
    : {}

  const deporte = Array.isArray(meta.sports) && meta.sports.length > 0
    ? (meta.sports[0]?.name || meta.sports[0])
    : meta.deporte || perfilRoot.sports?.[0]?.name || perfilRoot.sports?.[0] || '—'

  const infoExtra = meta.info_adicional || meta.otros || meta.additional_info || perfilProfile.info || '—'

  function activarEdicion() {
    setEditando(true)
  }

  function cancelarEdicion() {
    setEditando(false)
    setExitoInfo(false)
    setErrorInfo('')
    setErroresInfo({})
    llenarFormDesdePerfil(perfil || {})
  }

  function validarInfo() {
    const errores = {}
    if (infoForm.nombre.trim().length < 2) errores.nombre = 'El nombre debe tener al menos 2 caracteres.'
    if (!infoForm.fecha) errores.fecha = 'La fecha de nacimiento es obligatoria.'
    else if (new Date(infoForm.fecha) > new Date()) errores.fecha = 'La fecha no puede ser futura.'
    setErroresInfo(errores)
    return Object.keys(errores).length === 0
  }

  async function handleGuardarInfo(e) {
    e.preventDefault()
    setExitoInfo(false)
    setErrorInfo('')
    if (!validarInfo()) return

    const metaOld = perfil?.metadata || {}
    const body = {
      full_name: infoForm.nombre.trim(),
      birth_date: infoForm.fecha,
      metadata: {
        ...metaOld,
        sports: infoForm.deporte.trim()
          ? [{ name: infoForm.deporte.trim(), frequency_per_week: metaOld.sports?.[0]?.frequency_per_week || 3 }]
          : metaOld.sports || [],
        info_adicional: infoForm.metadata.trim() || null
      }
    }

    setGuardandoInfo(true)
    try {
      await updateMe(body)
    } catch (error) {
      console.warn('[Perfil] No se pudo confirmar con la API, se aplica de forma local.', error)
    } finally {
      const actualizado = updateUserData(body)
      setPerfil(actualizado)
      setExitoInfo(true)
      setEditando(false)
      setGuardandoInfo(false)
    }
  }

  function validarPass() {
    const errores = {}
    if (!passForm.actual.trim()) errores.actual = 'La contraseña actual es obligatoria.'
    if (passForm.nueva.trim().length < 8) errores.nueva = 'Mínimo 8 caracteres.'
    else if (!/[0-9]/.test(passForm.nueva) || !/[a-zA-Z]/.test(passForm.nueva)) errores.nueva = 'Debe incluir letras y números.'
    if (passForm.confirmar.trim() !== passForm.nueva.trim()) errores.confirmar = 'Las contraseñas no coinciden.'
    setErroresPass(errores)
    return Object.keys(errores).length === 0
  }

  async function handleCambiarPass(e) {
    e.preventDefault()
    setExitoPass(false)
    setErrorPass('')
    if (!validarPass()) return

    setGuardandoPass(true)
    try {
      await updatePassword(passForm.actual.trim(), passForm.nueva.trim())
      setExitoPass(true)
      setPassForm({ actual: '', nueva: '', confirmar: '' })
    } catch (error) {
      setErrorPass(error.message || 'No se pudo conectar con el servidor.')
    } finally {
      setGuardandoPass(false)
    }
  }

  const nombre = capitalizar(perfil?.full_name || perfil?.name || '')
  const email = (perfil?.email || '').toLowerCase()
  const fechaNac = formatearFecha(perfil?.birth_date || perfil?.fecha_nacimiento)
  const fechaReg = formatearFecha(perfil?.created_at || perfil?.fecha_registro)

  return (
    <main className="profile-shell">
      <section className="profile-topbar glass-panel">
        <div className="brand">
          <span className="brand-mark">SC</span>
          <div className="topbar-title">
            <h1>MI PERFIL</h1>
            <p>Gestiona tu información personal y preferencias de cuenta.</p>
          </div>
        </div>
        <div className="nav-actions">
          <Link to={config.dashboard} className="btn btn-outline">← Dashboard</Link>
        </div>
      </section>

      <section className="dash-nav-row glass-panel" style={{ marginTop: 14 }}>
        <ul className="nav-links">
          {config.navLinks.map((link) => (
            <li key={link.to}>
              <Link className={link.to === config.perfil ? 'active' : ''} to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="breadcrumb">
          <Link to={config.dashboard}>Inicio</Link>
          <span>›</span>
          <span>Perfil</span>
        </div>
      </section>

      <section className="profile-grid">
        <aside className="perfil-sidebar card">
          <div className="avatar-lg">👤</div>
          <h2 className="sidebar-nombre">{nombre || '—'}</h2>
          <p className="sidebar-rol-label">{config.label}</p>
          <span className={`badge badge-${rol}`}>{config.badge}</span>

          <div className="sidebar-datos">
            <div className="sidebar-dato-item"><span>✉️</span><div><small>Email</small><p>{email || '—'}</p></div></div>
            <div className="sidebar-dato-item"><span>📅</span><div><small>Fecha de nacimiento</small><p>{fechaNac}</p></div></div>
            <div className="sidebar-dato-item"><span>🛡️</span><div><small>Rol</small><p>{capitalizar(rol)}</p></div></div>
            <div className="sidebar-dato-item"><span>🗓️</span><div><small>Fecha de registro</small><p>{fechaReg}</p></div></div>
          </div>
        </aside>

        <section className="perfil-contenido">
          <article className="profile-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h3>Información Personal</h3>
                <p>Datos visibles y edición básica del perfil.</p>
              </div>
              {!editando && (
                <button className="btn-editar-perfil" type="button" onClick={activarEdicion}>✏️ Editar Perfil</button>
              )}
            </div>

            {!editando ? (
              <div className="perfil-vista" style={{ marginTop: 18 }}>
                <div className="vista-grid">
                  <div className="vista-campo"><small>Nombre completo</small><p>{nombre || '—'}</p></div>
                  <div className="vista-campo"><small>Email</small><p>{email || '—'}</p></div>
                  <div className="vista-campo"><small>Fecha de nacimiento</small><p>{fechaNac}</p></div>
                  <div className="vista-campo"><small>Deporte favorito</small><p>{capitalizar(deporte)}</p></div>
                  <div className="vista-campo" style={{ gridColumn: '1 / -1' }}><small>Otros / Metadata</small><p>{infoExtra || '—'}</p></div>
                </div>
              </div>
            ) : (
              <form className="perfil-form" style={{ marginTop: 18 }} onSubmit={handleGuardarInfo}>
                <div className="form-grid">
                  <FormField
                    id="edit-nombre"
                    label="Nombre completo *"
                    value={infoForm.nombre}
                    onChange={(e) => setInfoForm((p) => ({ ...p, nombre: e.target.value }))}
                    error={erroresInfo.nombre}
                  />
                  <FormField id="edit-email" label="Email" type="email" value={email} disabled error="El email no puede modificarse." />
                  <FormField
                    id="edit-fecha"
                    label="Fecha de nacimiento *"
                    type="date"
                    value={infoForm.fecha}
                    onChange={(e) => setInfoForm((p) => ({ ...p, fecha: e.target.value }))}
                    error={erroresInfo.fecha}
                  />
                  <FormField
                    id="edit-deporte"
                    label="Deporte favorito"
                    value={infoForm.deporte}
                    onChange={(e) => setInfoForm((p) => ({ ...p, deporte: e.target.value }))}
                  />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <FormField
                      id="edit-metadata"
                      label="Otros / Metadata (intereses, habilidades, etc.)"
                      as="textarea"
                      value={infoForm.metadata}
                      onChange={(e) => setInfoForm((p) => ({ ...p, metadata: e.target.value }))}
                    />
                  </div>
                </div>
                {exitoInfo && <div className="perfil-success">✓ Perfil actualizado correctamente.</div>}
                {errorInfo && <div className="perfil-error-general">{errorInfo}</div>}
                <div className="form-acciones">
                  <button className="btn-cancelar" type="button" onClick={cancelarEdicion}>Cancelar</button>
                  <button className="btn-guardar" type="submit" disabled={guardandoInfo}>
                    {guardandoInfo ? 'Guardando...' : '✓ Guardar cambios'}
                  </button>
                </div>
              </form>
            )}
            {!editando && exitoInfo && <div className="perfil-success" style={{ marginTop: 14 }}>✓ Perfil actualizado correctamente.</div>}
          </article>

          <article className="profile-card">
            <h3>Cambiar Contraseña</h3>
            <form style={{ marginTop: 18 }} onSubmit={handleCambiarPass}>
              <div className="form-grid">
                <FormField
                  id="pass-actual"
                  label="Contraseña actual *"
                  type="password"
                  value={passForm.actual}
                  onChange={(e) => setPassForm((p) => ({ ...p, actual: e.target.value }))}
                  error={erroresPass.actual}
                />
                <FormField
                  id="pass-nueva"
                  label="Nueva contraseña *"
                  type="password"
                  value={passForm.nueva}
                  onChange={(e) => setPassForm((p) => ({ ...p, nueva: e.target.value }))}
                  error={erroresPass.nueva}
                />
                <FormField
                  id="pass-confirmar"
                  label="Confirmar nueva contraseña *"
                  type="password"
                  value={passForm.confirmar}
                  onChange={(e) => setPassForm((p) => ({ ...p, confirmar: e.target.value }))}
                  error={erroresPass.confirmar}
                />
              </div>
              <div className="pass-hint">ℹ La contraseña debe tener al menos 8 caracteres, incluir números y letras.</div>
              {exitoPass && <div className="perfil-success">✓ Contraseña actualizada correctamente.</div>}
              {errorPass && <div className="perfil-error-general">{errorPass}</div>}
              <div className="form-acciones">
                <button className="btn-actualizar-pass" type="submit" disabled={guardandoPass}>
                  {guardandoPass ? 'Actualizando...' : '🔒 Actualizar contraseña'}
                </button>
              </div>
            </form>
          </article>
        </section>
      </section>
    </main>
  )
}

export default Perfil
