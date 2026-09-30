import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import FormAdicional from '../components/FormAdicional'
import Adicional from '../components/Adicional'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { lanzarParticulas } from '../utils/particulas'

const API = "https://adicionales-backend-production.up.railway.app"

function Dashboard() {
  const [adicionales, setAdicionales] = useState([])
  const navigate = useNavigate()
  const usuario = JSON.parse(localStorage.getItem('usuario'))
  const token = localStorage.getItem('token')
  const [mensaje, setMensaje] = useState("")

  async function cargarAdicionales() {
    const res = await fetch(API + "/adicionales", {
      headers: { Authorization: "Bearer " + token }
    })
    const datos = await res.json()
    setAdicionales(datos)
  }

  function tileClassName({ date }) {
    const fechaStr = date.toISOString().split('T')[0]
    const adicional = adicionales.find(function(a) {
      return a.fecha.split('T')[0] === fechaStr
    })
    if (!adicional) return null
    return adicional.pagado ? 'dia-cobrado' : 'dia-pendiente'
  }

  useEffect(function() {
    cargarAdicionales()
  }, [])

  async function agregarAdicional(form, evento) {
    await fetch(API + "/adicionales", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify(form)
    })
    if (evento) lanzarParticulas(evento.clientX, evento.clientY, 'registro')
    setMensaje("Adicional registrado")
    setTimeout(() => setMensaje(""), 3000)
    cargarAdicionales()
  }

  async function togglePagado(id, pagado, evento) {
    await fetch(API + "/adicionales/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({ pagado: pagado ? 0 : 1 })
    })
    if (!pagado && evento) lanzarParticulas(evento.clientX, evento.clientY, 'cobrado')
    cargarAdicionales()
  }

  async function eliminar(id) {
    await fetch(API + "/adicionales/" + id, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token }
    })
    cargarAdicionales()
  }

  function cerrarSesion() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/login')
  }

  const pendientes = adicionales.filter(function(a) { return !a.pagado })
  const pagados = adicionales.filter(function(a) { return a.pagado })

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Adicionales</h1>
        <div className="header-right">
          <span>Hola, {usuario?.nombre}</span>
          <button onClick={cerrarSesion} className="btn-logout">Cerrar sesión</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-main">
          <FormAdicional onAgregar={agregarAdicional} />
          {mensaje && <div className="mensaje-exito">{mensaje}</div>}

          <div className="seccion">
            <h2><span className="dot" />Pendientes de cobro <span className="count">{pendientes.length}</span></h2>
            {pendientes.length === 0 && <p className="vacio">No hay adicionales pendientes</p>}
            {pendientes.map(function(a) {
              return <Adicional key={a.id} adicional={a} onToggle={togglePagado} onEliminar={eliminar} />
            })}
          </div>

          <div className="seccion">
            <h2><span className="dot done" />Cobrados <span className="count">{pagados.length}</span></h2>
            {pagados.length === 0 && <p className="vacio">No hay adicionales cobrados aún</p>}
            {pagados.map(function(a) {
              return <Adicional key={a.id} adicional={a} onToggle={togglePagado} onEliminar={eliminar} />
            })}
          </div>
        </div>

        <div className="dashboard-sidebar">
          <div className="calendario-container">
            <h2>Calendario</h2>
            <Calendar
              locale="es-AR"
              tileClassName={tileClassName}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard