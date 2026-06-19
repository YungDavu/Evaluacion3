import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import EnergyBackground from '../components/EnergyBackground'

function PublicLayout() {
  return (
    <>
      <EnergyBackground />
      <Navbar />
      <Outlet />
      <footer className="site-footer">
        <p>© 2026 SportClub. Todos los derechos reservados.</p>
      </footer>
    </>
  )
}

export default PublicLayout
