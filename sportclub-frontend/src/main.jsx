import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'

// 1. Primero Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
// 2. Luego tus estilos globales
import './styles/index.css'
import './styles/global.css'
// 3. (Opcional) Si importaste App.css en App.jsx, déjalo ahí, 
// o impórtalo aquí también dependiendo de tus gustos.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)