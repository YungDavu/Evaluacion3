// Configuración centralizada por rol: evita repetir textos y rutas
// en cada layout o página que dependa del tipo de usuario.
export const ROLE_CONFIG = {
  user: {
    badge: 'user',
    label: 'Usuario del Sistema',
    dashboard: '/user/dashboard',
    perfil: '/user/perfil',
    navLinks: [
      { to: '/user/dashboard', label: 'Inicio' },
      { to: '/user/clases', label: 'Clases' },
      { to: '/user/reservas', label: 'Mis Reservas' },
      { to: '/user/progreso', label: 'Mi Progreso' },
      { to: '/user/perfil', label: 'Perfil' }
    ]
  },
  coach: {
    badge: 'coach',
    label: 'Entrenador',
    dashboard: '/coach/dashboard',
    perfil: '/coach/perfil',
    navLinks: [
      { to: '/coach/dashboard', label: 'Inicio' },
      { to: '/coach/mis-alumnos', label: 'Mis Alumnos' },
      { to: '/coach/mi-horario', label: 'Mi Horario' },
      { to: '/coach/reportes', label: 'Reportes' },
      { to: '/coach/perfil', label: 'Perfil' }
    ]
  },
  admin: {
    badge: 'admin',
    label: 'Administrador',
    dashboard: '/admin/dashboard',
    perfil: '/admin/perfil',
    navLinks: [
      { to: '/admin/dashboard', label: 'Inicio' },
      { to: '/admin/usuarios', label: 'Usuarios' },
      { to: '/admin/dashboard#estadisticas', label: 'Estadísticas' },
      { to: '/admin/dashboard#reportes', label: 'Reportes' },
      { to: '/admin/dashboard#configuracion', label: 'Configuración' },
      { to: '/admin/perfil', label: 'Perfil' }
    ]
  }
}

export function capitalizar(str) {
  if (!str) return '—'
  return String(str).replace(/\b\w/g, (l) => l.toUpperCase())
}

export function formatearFecha(fechaStr) {
  if (!fechaStr) return '—'
  const fecha = (fechaStr || '').split('T')[0]
  const partes = fecha.split('-')
  if (partes.length !== 3) return '—'
  return `${partes[2]}/${partes[1]}/${partes[0]}`
}
