import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="section-shell" style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1 className="page-title">404 — Página no encontrada</h1>
      <p className="page-subtitle">La ruta que buscas no existe dentro de SportClub.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </main>
  )
}

export default NotFound
