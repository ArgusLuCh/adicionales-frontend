function Adicional({ adicional, onToggle, onEliminar }) {
  const fecha = adicional.fecha.split('-').reverse().join('/')
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  const diaSemana = dias[new Date(adicional.fecha + 'T12:00:00').getDay()]
  return (
    <div className={`adicional-card ${adicional.pagado ? 'pagado' : ''}`}>
      <div className="adicional-info">
        <div className="adicional-empresa">{adicional.empresa}</div>
        <div className="adicional-detalle">{fecha} ({diaSemana}) · {adicional.horas} hs</div>
      </div>
      <div className="adicional-acciones">
        <button
          className={`btn-toggle ${adicional.pagado ? 'cobrado' : 'pendiente'}`}
          onClick={function(e) { onToggle(adicional.id, adicional.pagado, e) }}
        >
          {adicional.pagado ? "Cobrado" : "Pendiente"}
        </button>
        <button className="btn-eliminar" aria-label="Eliminar" onClick={() => onEliminar(adicional.id)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>
        </button>
      </div>
    </div>
  )
}

export default Adicional