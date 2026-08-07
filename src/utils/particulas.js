const svgRegistro = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="36" height="36">
  <rect x="18" y="8" width="32" height="40" rx="3" fill="none" stroke="#D4A853" stroke-width="3"/>
  <rect x="14" y="12" width="32" height="40" rx="3" fill="none" stroke="#D4A853" stroke-width="3"/>
  <rect x="26" y="18" width="14" height="4" rx="1" fill="#D4A853"/>
  <line x1="22" y1="28" x2="38" y2="28" stroke="#D4A853" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="22" y1="34" x2="38" y2="34" stroke="#D4A853" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="22" y1="40" x2="32" y2="40" stroke="#D4A853" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="20" cy="42" r="10" fill="#1A1A1A" stroke="#52B788" stroke-width="2.5"/>
  <polyline points="15,42 19,46 26,38" fill="none" stroke="#52B788" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`

const svgCobrado = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="36" height="36">
  <rect x="8" y="20" width="48" height="28" rx="4" fill="none" stroke="#52B788" stroke-width="3"/>
  <line x1="8" y1="30" x2="56" y2="30" stroke="#52B788" stroke-width="2.5"/>
  <circle cx="32" cy="42" r="5" fill="none" stroke="#52B788" stroke-width="2.5"/>
  <path d="M44 10 Q50 4 56 10 Q50 8 44 14" fill="#D4A853" stroke="#D4A853" stroke-width="1"/>
  <path d="M50 6 Q56 0 62 6 Q56 4 50 10" fill="#D4A853" stroke="#D4A853" stroke-width="1"/>
  <path d="M36 6 Q42 0 48 6 Q42 4 36 10" fill="#D4A853" stroke="#D4A853" stroke-width="1"/>
</svg>`

export function lanzarParticulas(x, y, tipo) {
  const svg = tipo === 'registro' ? svgRegistro : svgCobrado
  const cantidad = tipo === 'registro' ? 1 : 4

  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('div')
    el.className = 'particula'
    el.innerHTML = svg

    const offsetX = tipo === 'registro' ? 0 : (Math.random() - 0.5) * 80
    const offsetY = tipo === 'registro' ? -20 : (Math.random() - 0.5) * 40

    el.style.left = (x + offsetX - 18) + 'px'
    el.style.top = (y + offsetY - 18) + 'px'

    if (tipo === 'cobrado') {
      el.style.animationDuration = (0.8 + Math.random() * 0.8) + 's'
      el.style.animationDelay = (Math.random() * 0.3) + 's'
    }

    document.body.appendChild(el)
    setTimeout(() => el.remove(), 2000)
  }
}