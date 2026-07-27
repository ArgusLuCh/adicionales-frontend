import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = "https://adicionales-backend-production.up.railway.app"

function Registro() {
  const [form, setForm] = useState({ nombre: "", email: "", password: "" })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  async function handleRegistro() {
    const res = await fetch(API + "/auth/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
    const datos = await res.json()

    if (!res.ok) {
      setError(datos.error)
      return
    }

    localStorage.setItem('token', datos.token)
    localStorage.setItem('usuario', JSON.stringify(datos.usuario))
    navigate('/dashboard')
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Adicionales</h1>
        <h2>Crear cuenta</h2>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={function(e) { setForm({...form, nombre: e.target.value}) }}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={function(e) { setForm({...form, email: e.target.value}) }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={function(e) { setForm({...form, password: e.target.value}) }}
        />
        <button onClick={handleRegistro}>Crear cuenta</button>
        <p>¿Ya tenés cuenta? <a href="/login">Iniciar sesión</a></p>
      </div>
    </div>
  )
}

export default Registro