import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = "https://adicionales-backend-production.up.railway.app"

function Login() {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const navigate = useNavigate()

 async function handleLogin() {
  setLoading(true)
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form)
  })
  const datos = await res.json()
  setLoading(false)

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
        <h2>Iniciar sesión</h2>
        {error && <p className="error">{error}</p>}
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
          onKeyDown={function(e) { if (e.key === 'Enter') handleLogin() }}
        />
        <button onClick={handleLogin} disabled={loading}>
  {loading ? "Entrando..." : "Entrar"}
</button>
        <p>¿No tenés cuenta? <a href="/registro">Registrarse</a></p>
      </div>
    </div>
  )
}

export default Login