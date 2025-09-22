// src/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // ⏳ Mientras verifica la sesión
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500"></div>
        <span className="ml-4 text-lg">Verificando sesión...</span>
      </div>
    );
  }

  // ❌ Si no está autenticado → redirige al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Si está autenticado → renderiza la ruta protegida
  return <Outlet />;
}

export default ProtectedRoute;
