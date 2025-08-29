import React, { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../api'

export default function Dashboard({ onLogout }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  async function fetchUsers(){
    setLoading(true)
    try{
      const res = await getUsers()
      if (res.status === 401) {
        setMsg('Token invalide. Veuillez vous reconnecter.');
        onLogout();
        return;
      }
      if (!res.ok) { const err = await res.json().catch(()=>({message:'Erreur'})); setMsg(err.message || 'Erreur serveur'); return }
      const data = await res.json()
      setUsers(data)
    }catch(e){ setMsg('Impossible de joindre le serveur') }
    setLoading(false)
  }

  useEffect(()=>{ fetchUsers() }, [])

  async function handleDelete(id){
    if(!confirm('Supprimer cet utilisateur ?')) return;
    try{
      const res = await deleteUser(id)
      if(res.ok) fetchUsers()
      else { const err = await res.json().catch(()=>({message:'Erreur'})); setMsg(err.message) }
    }catch(e){ setMsg('Erreur réseau') }
  }

  return (
    <div className="container">
      <header>
        <h1>Dashboard</h1>
        <div>
          <button onClick={onLogout}>Se déconnecter</button>
        </div>
      </header>

      {msg && <div className="msg">{msg}</div>}

      {loading ? <p>Chargement...</p> : (
        <table>
          <thead><tr><th>ID</th><th>Email</th><th>Role</th><th>Créé</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.created_at}</td>
                <td><button onClick={()=>handleDelete(u.id)}>Supprimer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
