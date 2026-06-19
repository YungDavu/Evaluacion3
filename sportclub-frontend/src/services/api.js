// Configuración central de conexión al backend.
// Si cambia la URL del backend, solo se debe modificar este archivo.
export const API_BASE = 'http://localhost:3000'

function getToken() {
  return localStorage.getItem('token') || ''
}

export function authHeaders(extra = {}) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
    ...extra
  }
}

// Wrapper genérico para llamadas a la API.
// Lanza un Error con el mensaje del backend cuando la respuesta no es ok.
export async function apiFetch(path, { method = 'GET', body, headers, auth = false } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: auth ? authHeaders(headers) : { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok && res.status !== 400 && res.status !== 401) {
    throw new Error(data.message || `Error ${res.status}`)
  }

  return { ok: res.ok, status: res.status, data }
}
