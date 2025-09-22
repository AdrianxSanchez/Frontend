// src/context/AuthContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { registerRequest, loginRequest } from "../api/auth";

export const AuthContext = createContext();

// ✅ Hook para usar el contexto
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔹 Registrar usuario
  const signup = async (userData) => {
    try {
      const res = await registerRequest(userData);
      console.log("Respuesta signup:", res);
      setUser(res.user); // ✅ ahora usamos res.user, no res.data.user
      setIsAuthenticated(true);
    } catch (err) {
      console.error("Error en registro:", err.response?.data || err.message);
      setIsAuthenticated(false);
    }
  };

  // 🔹 Login usuario
  const signin = async (userData) => {
    try {
      const res = await loginRequest(userData);
      console.log("Respuesta login:", res);
      setUser(res.user); // ✅ ahora usamos res.user
      setIsAuthenticated(true);
    } catch (err) {
      console.error("Error en login:", err.response?.data || err.message);
      setIsAuthenticated(false);
    }
  };

  // 🔹 Logout
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
  };

  // 🔹 Verificar si hay sesión guardada en localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  // 🔹 Guardar en localStorage cuando cambia el usuario
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, signup, signin, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
