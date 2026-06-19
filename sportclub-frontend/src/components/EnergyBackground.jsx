// Fondo decorativo animado que se repite en todas las pantallas.
// Se extrajo como componente para no repetir el mismo bloque de HTML.
function EnergyBackground() {
  return (
    <div className="energy-bg" aria-hidden="true">
      <span className="ray ray-1"></span>
      <span className="ray ray-2"></span>
      <span className="ray ray-3"></span>
      <span className="ray ray-4"></span>
    </div>
  )
}

export default EnergyBackground
