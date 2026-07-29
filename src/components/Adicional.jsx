function Adicional({ adicional, onToggle, onEliminar }) {
  console.log("fecha raw:", adicional.fecha)
  const fecha = new Date(adicional.fecha).toLocaleDateString('es-AR', { timeZone: 'America/Argentina/Salta' })

  return (
    <div className={`adicional-card ${adicional.pagado ? 'pagado' : ''}`}>
      <div className="adicional-info">
        <div className="adicional-empresa">{adicional.empresa}</div>
        <div className="adicional-detalle">{fecha} · {adicional.horas}hs</div>
      </div>
      <div className="adicional-acciones">
        <button
          className={`btn-toggle ${adicional.pagado ? 'cobrado' : 'pendiente'}`}
          onClick={() => onToggle(adicional.id, adicional.pagado)}
        >
          {adicional.pagado ? "✅ Cobrado" : "⏳ Pendiente"}
        </button>
        <button className="btn-eliminar" onClick={() => onEliminar(adicional.id)}>🗑️</button>
      </div>
    </div>
  )
}

export default Adicional