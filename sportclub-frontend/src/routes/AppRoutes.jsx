import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts exactos de tu carpeta src/layouts/
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import CoachLayout from '../layouts/CoachLayout';
import UserLayout from '../layouts/UserLayout';

// Vistas exactas de tu carpeta src/pages/
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import Perfil from '../pages/Perfil';

import AdminDashboard from '../pages/admin/AdminDashboard';
import GestionUsuarios from '../pages/admin/GestionUsuarios';
import Deportes from '../pages/admin/Deportes';
import Equipos from '../pages/admin/Equipos';
import Entrenamientos from '../pages/admin/Entrenamientos';
import Reportes from '../pages/admin/Reportes';
import CoachDashboard from '../pages/coach/CoachDashboard';
import MisAlumnos from '../pages/coach/MisAlumnos';
import MiHorario from '../pages/coach/MiHorario';
import ReportesCoach from '../pages/coach/ReportesCoach';
import UserDashboard from '../pages/user/UserDashboard';
import Clases from '../pages/user/Clases';
import Reservas from '../pages/user/Reservas';
import MiProgreso from '../pages/user/MiProgreso';

// Layouts
import AdminSidebarLayout from '../layouts/AdminSidebarLayout';
import CoachSidebarLayout from '../layouts/CoachSidebarLayout';
import UserSidebarLayout from '../layouts/UserSidebarLayout';

// Guardián de seguridad en src/components/
import ProtectedRoute from '../components/ProtectedRoute';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* 1. RUTAS PÚBLICAS */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* 2. RUTAS PROTEGIDAS PARA EL ADMINISTRADOR */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
          <Route path="/admin" element={<AdminSidebarLayout />}>
            <Route path="usuarios" element={<GestionUsuarios />} />
            <Route path="deportes" element={<Deportes />} />
            <Route path="equipos" element={<Equipos />} />
            <Route path="entrenamientos" element={<Entrenamientos />} />
            <Route path="reportes" element={<Reportes />} />
          </Route>
        </Route>

        {/* 3. RUTAS PROTEGIDAS PARA EL COACH */}
        <Route element={<ProtectedRoute allowedRoles={['coach']} />}>
          <Route path="/coach" element={<CoachLayout />}>
            <Route path="dashboard" element={<CoachDashboard />} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
          <Route path="/coach" element={<CoachSidebarLayout />}>
            <Route path="mis-alumnos" element={<MisAlumnos />} />
            <Route path="mi-horario" element={<MiHorario />} />
            <Route path="reportes" element={<ReportesCoach />} />
          </Route>
        </Route>

        {/* 4. RUTAS PROTEGIDAS PARA EL USUARIO */}
        <Route element={<ProtectedRoute allowedRoles={['user']} />}>
          <Route path="/user" element={<UserLayout />}>
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="perfil" element={<Perfil />} />
          </Route>
          <Route path="/user" element={<UserSidebarLayout />}>
            <Route path="clases" element={<Clases />} />
            <Route path="reservas" element={<Reservas />} />
            <Route path="progreso" element={<MiProgreso />} />
          </Route>
        </Route>

        {/* 5. MANEJO DE ERROR 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;