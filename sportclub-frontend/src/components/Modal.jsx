// Modal genérico reutilizable (usado por GestionUsuarios para
// crear/editar y para confirmar eliminación). Cierra al hacer click
// fuera del contenido, igual que en el script original.
function Modal({ open, onClose, small = false, children }) {
  if (!open) return null

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="gu-modal-overlay" onClick={handleOverlayClick}>
      <div className={`gu-modal${small ? ' gu-modal-sm' : ''}`}>{children}</div>
    </div>
  )
}

export default Modal
