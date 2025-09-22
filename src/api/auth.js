// src/api/auth.js
import axios from "./axios.js";

// 🔹 Registro de usuario
export const registerRequest = (user) =>
  axios.post("/register", user).then((res) => res.data);

// 🔹 Inicio de sesión
export const loginRequest = (user) =>
  axios.post("/login", user).then((res) => res.data);

// 🔹 Verificación del token
export const verifyTokenRequest = () =>
  axios.get("/verify").then((res) => res.data);

// 🔹 Cerrar sesión
export const logoutRequest = () =>
  axios.post("/logout").then((res) => res.data);
