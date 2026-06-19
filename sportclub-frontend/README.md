# SportClub — Front End (React + Vite + React Router)

Este proyecto es la migración del front end original (HTML + CSS + JS plano,
multi-página) a una **SPA con React**, siguiendo la estructura pedida en la
guía de laboratorio (Unidad 3 — Navegación, rutas y templates).

No se tocó el backend: todas las llamadas siguen apuntando a
`http://localhost:3000`, igual que en `main.js`, `gestionUsuarios.js` y `perfil.js`.

## 1. Cómo correrlo

```bash
npm install
npm run dev
```

Luego abrir `http://localhost:5173`.

> Asegúrate de tener el backend corriendo en `http://localhost:3000`
> para que el login, registro y CRUD de usuarios funcionen.

## 2. Estructura de carpetas

```
src/
├── components/     Piezas reutilizables (Navbar, FormField, Modal,
│                    EnergyBackground, ProtectedRoute).
├── context/         AuthContext: guarda el usuario y token de sesión
│                    en memoria + localStorage, y expone login/logout.
├── layouts/          Templates base por rol (estructura común: topbar,
│                    menú, Outlet para la página hija).
├── pages/            Vistas principales del sistema.
│   ├── user/          Dashboard del usuario.
│   ├── coach/          Dashboard del coach.
│   └── admin/           Dashboard admin + Gestión de Usuarios.
├── routes/           AppRoutes.jsx: archivo central con TODAS las rutas.
├── services/          Conexión al backend (api.js, authService.js,
│                    userService.js). Antes esta lógica vivía mezclada
│                    dentro de main.js, perfil.js y gestionUsuarios.js.
├── styles/            global.css (el mismo style.css original, consolidado).
└── utils/             roleConfig.js: textos y rutas de navegación según
                       el rol (user / coach / admin), antes repetidos en
                       perfil.js (CONFIG_ROL).
```

## 3. Equivalencia con el proyecto original

| Archivo original              | Ahora vive en…                                      |
|--------------------------------|------------------------------------------------------|
| `index.html`                   | `pages/Home.jsx` + `layouts/PublicLayout.jsx`        |
| `login.html` + lógica de `main.js` | `pages/Login.jsx`                                |
| `registerC.html` + `main.js`   | `pages/Register.jsx`                                 |
| `recoverC.html` + `main.js`    | `pages/Recover.jsx`                                   |
| `dashboardC.html`              | `layouts/UserLayout.jsx` + `pages/user/UserDashboard.jsx` |
| `dashboardCO.html`             | `layouts/CoachLayout.jsx` + `pages/coach/CoachDashboard.jsx` |
| `dashboardA.html`              | `layouts/AdminLayout.jsx` + `pages/admin/AdminDashboard.jsx` |
| `gestionUsuarios.html` + `.js` | `layouts/AdminSidebarLayout.jsx` + `pages/admin/GestionUsuarios.jsx` |
| `perfil.html` + `perfil.js`    | `pages/Perfil.jsx` (una sola página, reusada por los 3 roles) |
| `style.css` + `estilosA/C/CO.css`, `gestionUsuarios.css`, `perfil.css` | `styles/global.css` (todo estaba ya consolidado en un solo archivo) |
| `localStorage` manual en cada script | `context/AuthContext.jsx` |
| `protegerDashboard()` / `protegerAdmin()` | `components/ProtectedRoute.jsx` |

## 4. Rutas disponibles

| Ruta                  | Acceso        |
|------------------------|---------------|
| `/`                     | Pública        |
| `/login`                | Pública        |
| `/register`             | Pública        |
| `/recover`               | Pública        |
| `/user/dashboard`        | Rol `user`      |
| `/user/perfil`           | Rol `user`      |
| `/coach/dashboard`       | Rol `coach`     |
| `/coach/perfil`          | Rol `coach`     |
| `/admin/dashboard`       | Rol `admin`     |
| `/admin/usuarios`        | Rol `admin`     |
| `/admin/perfil`          | Rol `admin`     |

`ProtectedRoute` redirige a `/login` si no hay sesión, y a su propio
dashboard si el rol no corresponde a la ruta (igual que hacía el
`main.js` original con `protegerDashboard()`).

## 5. Por qué dos layouts para Admin

El diseño original usa dos estilos distintos para el rol admin:
`dashboardA.html` (topbar + menú horizontal, igual que user/coach) y
`gestionUsuarios.html` (panel lateral / sidebar). Para no perder ese
diseño se crearon dos layouts: `AdminLayout` (topbar) y
`AdminSidebarLayout` (sidebar), ambos protegidos por el mismo rol `admin`.
El sidebar queda listo para sumar más módulos (Deportes, Equipos,
Entrenamientos, Reportes) sin tocar el resto del proyecto.

## 6. Siguientes pasos sugeridos para tu equipo

- Cada integrante puede tomar un módulo de `pages/` sin pisar el trabajo
  de los demás.
- Nuevas llamadas al backend van en `services/`.
- Nuevos componentes reutilizables van en `components/`.
- Si se agrega un nuevo rol o sección, solo hay que tocar
  `routes/AppRoutes.jsx`.
