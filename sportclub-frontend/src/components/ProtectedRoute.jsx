import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated, getUser } from '../services/authService';

function ProtectedRoute({ allowedRoles }) {
  // Si no hay token válido en el navegador, va directo al Login
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado pero su rol no coincide con los permitidos
  const user = getUser();
  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    return <Navigate to="/login" replace />; 
  }

  return <Outlet />;
}

export default ProtectedRoute;