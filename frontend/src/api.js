const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res;
}

export async function register(email, password) {
  return fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
}

function tokenHeader() {
  const token = localStorage.getItem('token');
  return { Authorization: token ? `Bearer ${token}` : '' };
}

export async function getUsers() {
  return fetch(`${API_BASE}/users`, { headers: { ...tokenHeader() } });
}

export async function deleteUser(id) {
  return fetch(`${API_BASE}/users/${id}`, { method: 'DELETE', headers: { ...tokenHeader() } });
}
