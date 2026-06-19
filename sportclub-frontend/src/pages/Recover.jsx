import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import FormField from '../components/FormField'
import { recoverPassword } from '../services/authService'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Recover() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [loading, setLoading] = useState(false)

  function validar() {
    if (!email.trim()) {
      setError('El correo electrónico es obligatorio.')
      return false
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.')
      return false
    }
    setError('')
    return true
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSuccessMsg('')
    if (!validar()) return

    setLoading(true)
    try {
      await recoverPassword(email.trim())
    } finally {
      setSuccessMsg('✓ Si el correo existe, recibirás las instrucciones en breve.')
      setEmail('')
      setError('')
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      asideTitle="Recupera tu acceso y vuelve a entrenar."
      asideText="Te mostramos un diseño nuevo, limpio y más deportivo. La lógica de recuperación sigue apuntando al mismo backend."
      benefits={['🔐 Flujo claro y directo', '⚡ Misma API del proyecto', '✨ Interfaz más moderna']}
    >
      <h2>Recuperar contraseña</h2>
      {successMsg && <p className="login-success" style={{ display: 'block' }}>{successMsg}</p>}

      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <FormField
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="tuusuario@correo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
        />

        <div className="auth-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar instrucciones'}
          </button>
          <div className="auth-links">
            <Link to="/login">Volver al inicio de sesión</Link>
          </div>
        </div>
      </form>
    </AuthLayout>
  )
}

export default Recover
