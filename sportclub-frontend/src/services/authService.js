import { API_BASE, authHeaders, apiFetch } from './api'

const API_URL = `${API_BASE}/api`;

export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Credenciales inválidas.');
  }

  const token = data.token || (data.data && data.data.token);
  const user = data.user || (data.data && data.data.user);

  if (token && user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  }

  throw new Error('Respuesta del servidor no válida.');
};

export const register = async (payload) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  return { ok: response.ok, status: response.status, data };
};

export const getMe = async () => {
  const { ok, data } = await apiFetch('/api/auth/me', { auth: true });
  if (!ok) throw new Error(data.message || 'No se pudo obtener el perfil.');
  return data.user || data;
};

export const updateMe = async (payload) => {
  const { ok, data } = await apiFetch('/api/auth/me', { method: 'PUT', body: payload, auth: true });
  if (!ok) throw new Error(data.message || 'No se pudo actualizar el perfil.');
  return data.user || data;
};

export const updatePassword = async (currentPassword, newPassword) => {
  const { ok, data } = await apiFetch('/api/auth/password', {
    method: 'PUT',
    body: { current_password: currentPassword, new_password: newPassword },
    auth: true
  });
  if (!ok) throw new Error(data.message || 'No se pudo actualizar la contraseña.');
  return data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getToken = () => localStorage.getItem('token');

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => !!getToken();