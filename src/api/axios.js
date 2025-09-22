// src/api/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://10.74.110.221:3000/api", // 👈 API en VM2
  withCredentials: true, // permite enviar cookies/tokens si es necesario
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ✅ Interceptor de respuestas (manejo global de errores)
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("❌ Error en la API:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default instance;
