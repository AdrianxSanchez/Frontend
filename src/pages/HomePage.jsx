import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, NotebookPen, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {!isAuthenticated && (
        <>
          {/* Fondo animado de partículas */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 2 }}
          >
            {[...Array(40)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  opacity: 0,
                }}
                animate={{
                  y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 6 + Math.random() * 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Sección de bienvenida (se oculta al loguearse) */}
          <section className="relative flex flex-col items-center justify-center text-center px-6 py-20 z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Espacio para el logo */}
              <img
                src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" // Reemplaza esta URL con la de tu logo
                alt="FAPPSC Logo"
                className="h-24 w-auto mb-4 mx-auto"
              />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400"
            >
              Bienvenido a FAPPSC
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg text-gray-300 max-w-2xl mb-10"
            >
              Tu espacio seguro para organizar ideas, crear notas y gestionar tu
              información con facilidad.
            </motion.p>
          </section>
        </>
      )}

      {/* Botones dinámicos */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex gap-4 justify-center"
      >
        {!isAuthenticated ? (
          <>
            <Link
              to="/login"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-2xl shadow-lg font-medium flex items-center gap-2 transition"
            >
              Iniciar Sesión <ArrowRight size={18} />
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-2xl shadow-lg font-medium transition"
            >
              Registrarse
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/notes"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-2xl shadow-lg font-medium transition flex flex-col items-center gap-2"
            >
              <NotebookPen className="w-8 h-8" />
              Ver mis notas
            </Link>
            <Link
              to="/add-note"
              className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 rounded-2xl shadow-lg font-medium transition flex flex-col items-center gap-2"
            >
              <NotebookPen className="w-8 h-8" />
              Crear notas
            </Link>
          </>
        )}
      </motion.div>

      {/* Sección de características (siempre visible) */}
      <section className="relative grid md:grid-cols-3 gap-8 px-8 py-20 max-w-6xl mx-auto z-10">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/50 rounded-2xl p-6 shadow-lg backdrop-blur-sm border border-gray-700"
        >
          <NotebookPen className="text-purple-400 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Notas rápidas</h3>
          <p className="text-gray-400">
            Crea y organiza tus ideas en cuestión de segundos con un diseño minimalista.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/50 rounded-2xl p-6 shadow-lg backdrop-blur-sm border border-gray-700"
        >
          <ShieldCheck className="text-blue-400 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Seguridad</h3>
          <p className="text-gray-400">
            Tus datos están protegidos con autenticación segura y cifrado de sesiones.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/50 rounded-2xl p-6 shadow-lg backdrop-blur-sm border border-gray-700"
        >
          <Sparkles className="text-pink-400 mb-4" size={40} />
          <h3 className="text-xl font-bold mb-2">Experiencia moderna</h3>
          <p className="text-gray-400">
            Interfaz clara, animaciones suaves y accesible desde cualquier dispositivo.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

export default HomePage;
