import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import FormField from '../components/FormField'
import { register } from '../services/authService'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialForm = {
  nombre: '',
  edad: '',
  deporte: '',
  nivel: '',
  objetivo: '',
  email: '',
  password: '',
  passwordConfirm: '',
  infoAdicional: ''
}

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  function validar() {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
    else if (form.nombre.trim().length < 2) e.nombre = 'El nombre debe tener al menos 2 caracteres.'

    if (form.edad !== '') {
      const edadNum = Number(form.edad)
      if (Number.isNaN(edadNum) || edadNum < 5 || edadNum > 120) {
        e.edad = 'Ingresa una edad válida (entre 5 y 120).'
      }
    }

    if (!form.email.trim()) e.email = 'El correo electrónico es obligatorio.'
    else if (!EMAIL_REGEX.test(form.email.trim())) e.email = 'Ingresa un correo electrónico válido.'

    if (!form.password.trim()) e.password = 'La contraseña es obligatoria.'
    else if (form.password.trim().length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres.'

    if (!form.passwordConfirm.trim()) e.passwordConfirm = 'Debes repetir la contraseña.'
    else if (form.passwordConfirm.trim() !== form.password.trim()) e.passwordConfirm = 'Las contraseñas no coinciden.'

    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMsg('')
    if (!validar()) return

    let birthDate = null
    const edadNum = Number(form.edad)
    if (form.edad && !Number.isNaN(edadNum) && edadNum > 0) {
      const anioNacimiento = new Date().getFullYear() - edadNum
      birthDate = `${anioNacimiento}-01-01`
    }

    const body = {
      full_name: form.nombre.trim(),
      email: form.email.trim(),
      password: form.password.trim(),
      password_confirmation: form.passwordConfirm.trim(),
      birth_date: birthDate,
      metadata: {
        practica_deporte: form.deporte === 'si',
        sports: form.deporte === 'si' ? [{ name: form.objetivo.trim() || 'general', frequency_per_week: 3 }] : [],
        objetivo: form.objetivo.trim() || null,
        nivel: form.nivel || null,
        info_adicional: form.infoAdicional.trim() || null
      }
    }

    setLoading(true)
    try {
      const { ok, status, data } = await register(body)
      if (ok || status === 201) {
        navigate('/login?registro=ok')
        return
      }
      const msg = data.message || ''
      if (/email|correo|exist/i.test(msg)) {
        setErrors((prev) => ({ ...prev, email: 'Este correo ya está registrado.' }))
      } else {
        setErrorMsg(msg || 'No se pudo completar el registro. Intenta nuevamente.')
      }
    } catch (error) {
      console.error('[SportClub] Error en registro:', error)
      setErrorMsg('No se pudo conectar con el servidor. Verifica que el backend esté activo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      asideTitle="Únete al club y activa tu progreso."
      asideText="Crea tu cuenta de usuario manteniendo la conexión con el backend actual. Solo se ha renovado el front end."
      benefits={[
        '🔵 Perfil de usuario con estética deportiva',
        '🎯 Objetivos y nivel de entrenamiento',
        '⚙️ Validaciones visuales mejoradas'
      ]}
    >
      <h2>Registro de usuario</h2>
      {errorMsg && <p className="login-error" style={{ display: 'block' }}>{errorMsg}</p>}

      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <div className="form-grid-2">
          <FormField
            id="nombre"
            label="Nombre *"
            placeholder="Tu nombre completo"
            value={form.nombre}
            onChange={update('nombre')}
            error={errors.nombre}
          />
          <FormField
            id="edad"
            label="Edad"
            type="number"
            min="5"
            max="120"
            placeholder="Ej: 21"
            value={form.edad}
            onChange={update('edad')}
            error={errors.edad}
          />
        </div>

        <div className="form-grid-2">
          <FormField id="deporte" label="¿Practica deporte?" as="select" value={form.deporte} onChange={update('deporte')}>
            <option value="">Seleccione una opción</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </FormField>
          <FormField id="nivel" label="Nivel" as="select" value={form.nivel} onChange={update('nivel')}>
            <option value="">Seleccione nivel</option>
            <option value="principiante">Principiante</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </FormField>
        </div>

        <FormField
          id="objetivo"
          label="Objetivo personal"
          placeholder="Ej: mejorar resistencia"
          value={form.objetivo}
          onChange={update('objetivo')}
        />

        <FormField
          id="email"
          label="Correo electrónico *"
          type="email"
          placeholder="tuusuario@correo.com"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
        />

        <div className="form-grid-2">
          <FormField
            id="password"
            label="Contraseña *"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={form.password}
            onChange={update('password')}
            error={errors.password}
          />
          <FormField
            id="password_confirm"
            label="Repetir contraseña *"
            type="password"
            placeholder="Repite la contraseña"
            value={form.passwordConfirm}
            onChange={update('passwordConfirm')}
            error={errors.passwordConfirm}
          />
        </div>

        <FormField
          id="info_adicional"
          label="Información adicional (opcional)"
          as="textarea"
          placeholder="Cuéntanos tus intereses, experiencia o notas importantes"
          value={form.infoAdicional}
          onChange={update('infoAdicional')}
        />

        <div className="auth-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
          <div className="auth-links">
            <Link to="/login">Volver al inicio de sesión</Link>
          </div>
        </div>
      </form>
    </AuthLayout>
  )
}

export default Register
