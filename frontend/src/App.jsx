import React, { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

export default function App() {
  const token = localStorage.getItem('token');
  const [authed, setAuthed] = useState(!!token);
  if (!authed) return <Login onLogin={() => setAuthed(true)} />
  return <Dashboard onLogout={() => { localStorage.removeItem('token'); setAuthed(false); }} />
}
