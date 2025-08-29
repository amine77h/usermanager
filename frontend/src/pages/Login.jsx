import React, { useState } from 'react'
import { login } from '../api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await login(email, password);
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('token', data.token);
        onLogin();
      } else if (res.status === 401) {
        setMsg('Identifiants invalides');
      } else {
        const error = await res.json().catch(()=>({message:'Erreur'}));
        setMsg(error.message || 'Erreur serveur');
      }
    } catch (err) {
      setMsg('Impossible de contacter le serveur');
    }
  }

  return (
    <div className="center">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Connexion</h2>
        {msg && <div className="msg">{msg}</div>}
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} />
        <label>Mot de passe</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  )
}
