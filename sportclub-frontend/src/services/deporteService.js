import { API_BASE, authHeaders } from './api';

const BASE_PATH = '/api/deportes';
const STORAGE_KEY = 'sportclub-deportes-fallback';

const defaultDeportes = [
  { id: 1, name: 'Fútbol', description: 'Deporte en equipo con balón.', status: true },
  { id: 2, name: 'Natación', description: 'Entrenamiento en piscina para resistencia.', status: true },
  { id: 3, name: 'Boxeo', description: 'Deporte de combate con técnica y fuerza.', status: false },
];

function getLocalDeportes() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultDeportes;
  } catch {
    return defaultDeportes;
  }
}

function saveLocalDeportes(deportes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(deportes));
}

async function tryFetch(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || 'GET',
    headers: authHeaders(),
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 404) {
    return { fallback: true };
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Error ${response.status}`);
  }

  return { data, fallback: false };
}

export async function getDeportes() {
  const result = await tryFetch(BASE_PATH);
  if (result.fallback) {
    return getLocalDeportes();
  }

  const payload = result.data;
  return Array.isArray(payload)
    ? payload
    : payload.data || payload.deportes || [];
}

export async function createDeporte(payload) {
  const result = await tryFetch(BASE_PATH, { method: 'POST', body: payload });
  if (result.fallback) {
    const deportes = getLocalDeportes();
    const nextId = deportes.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const newDeporte = { id: nextId, status: true, ...payload };
    const updated = [...deportes, newDeporte];
    saveLocalDeportes(updated);
    return newDeporte;
  }

  return result.data;
}

export async function updateDeporte(id, payload) {
  const result = await tryFetch(`${BASE_PATH}/${id}`, { method: 'PUT', body: payload });
  if (result.fallback) {
    const deportes = getLocalDeportes();
    const updated = deportes.map((item) =>
      item.id === Number(id) ? { ...item, ...payload } : item
    );
    saveLocalDeportes(updated);
    return updated.find((item) => item.id === Number(id));
  }

  return result.data;
}

export async function toggleDeporteStatus(id, currentStatus) {
  const result = await tryFetch(`${BASE_PATH}/${id}`, {
    method: 'PATCH',
    body: { status: !currentStatus },
  });
  if (result.fallback) {
    const deportes = getLocalDeportes();
    const updated = deportes.map((item) =>
      item.id === Number(id) ? { ...item, status: !currentStatus } : item
    );
    saveLocalDeportes(updated);
    return updated.find((item) => item.id === Number(id));
  }

  return result.data;
}

export async function deleteDeporte(id) {
  const result = await tryFetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });
  if (result.fallback) {
    const deportes = getLocalDeportes();
    const updated = deportes.filter((item) => item.id !== Number(id));
    saveLocalDeportes(updated);
    return true;
  }

  return true;
}
