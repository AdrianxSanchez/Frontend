// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { NoteProvider } from "./context/NotesContext";

import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import { NotesPage } from "./pages/NotesPages";
import NotesFormPage from "./pages/NotesFormPage";
import ProfilePage from "./pages/ProfilePage";
import HomePage from "./pages/HomePage";

import ProtectedRoute from "./ProtectedRoute";
import Navbar1 from "./components/Navbar1";
import Navbar2 from "./components/Navbar2";

// El componente App ahora contendrá toda la lógica de rutas y la Navbar
function App() {
  return (
    <AuthProvider>
      <NoteProvider>
        <BrowserRouter>
          <div className="relative">
            <MainLayout />
            <Routes>
              {/* Rutas públicas sin la Navbar */}
              <Route path="/login" element={<LoginWrapper><LoginPage /></LoginWrapper>} />
              <Route path="/register" element={<LoginWrapper><RegisterPage /></LoginWrapper>} />
              
              {/* Ruta para la página de inicio con la Navbar */}
              <Route path="/" element={<HomePage />} />

              {/* Rutas protegidas */}
              <Route element={<ProtectedRoute />}>
                <Route path="/notes" element={<NotesPage />} />
                <Route path="/add-note" element={<NotesFormPage />} />
                <Route path="/notes/:id" element={<NotesFormPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Route>
            </Routes>
          </div>
        </BrowserRouter>
      </NoteProvider>
    </AuthProvider>
  );
}

// Layout principal con Navbar dinámico
function MainLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="text-center mt-10 text-white">Cargando...</div>;
  }

  // No renderiza ninguna Navbar en las páginas de login y register
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  // Renderiza Navbar2 si el usuario está logueado, de lo contrario Navbar1
  return user ? <Navbar2 /> : <Navbar1 />;
}

// Fondo especial para login y register
function LoginWrapper({ children }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600 opacity-30 blur-[150px] rounded-full"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-600 opacity-30 blur-[150px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-700 opacity-20 blur-[200px] rounded-full"></div>
      </div>
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}

export default App;
