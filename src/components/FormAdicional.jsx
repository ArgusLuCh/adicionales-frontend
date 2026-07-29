import { useState } from 'react'

function FormAdicional({ onAgregar }) {
  const [form, setForm] = useState({ empresa: "", fecha: "", horas: "" })

  async function handleSubmit() {
    if (!form.empresa || !form.fecha || !form.horas) return
    await onAgregar(form)
    setForm({ empresa: "", fecha: "", horas: "" })
  }

  return (
    <div className="form-adicional">
      <h2>Registrar adicional</h2>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Empresa"
          value={form.empresa}
          onChange={function(e) { setForm({...form, empresa: e.target.value}) }}
        />
        <input
          type="date"
          value={form.fecha}
          onChange={function(e) { setForm({...form, fecha: e.target.value}) }}
        />
        <input
        type="number"
        placeholder="Horas"
        value={form.horas}
        onChange={function(e) { setForm({...form, horas: e.target.value}) }}
        onKeyDown={function(e) { if (e.key === 'Enter') handleSubmit() }}
        />
        <button onClick={handleSubmit}>Registrar</button>
      </div>
    </div>
  )
}

export default FormAdicional