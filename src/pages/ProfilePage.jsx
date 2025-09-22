// src/pages/ProfilePage.jsx
import { motion } from "framer-motion";
import { User, Mail, Calendar, LogOut, Edit3, NotebookPen } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col items-center py-16 px-6">
      {/* Avatar */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <img
          src={user?.avatar || "https://ui-avatars.com/api/?name=" + user?.name}
          alt="User Avatar"
          className="w-32 h-32 rounded-full border-4 border-purple-500 shadow-lg"
        />
      </motion.div>

      {/* Nombre */}
      <motion.h2
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl font-bold mb-2"
      >
        {user?.name || "Usuario"}
      </motion.h2>

      {/* Email */}
      <motion.p
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-gray-400 mb-6 flex items-center gap-2"
      >
        <Mail size={18} /> {user?.email || "correo@ejemplo.com"}
      </motion.p>

      {/* Botones de acción */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4 mb-12"
      >
        <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-2xl shadow-lg font-medium flex items-center gap-2 transition">
          <Edit3 size={18} /> Editar Perfil
        </button>
        <button
          onClick={logout}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-2xl shadow-lg font-medium flex items-center gap-2 transition"
        >
          <LogOut size={18} /> Cerrar Sesión
        </button>
      </motion.div>

      {/* Estadísticas del usuario */}
      <section className="grid md:grid-cols-3 gap-8 max-w-4xl w-full">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/60 rounded-2xl p-6 shadow-lg border border-gray-700"
        >
          <NotebookPen className="text-purple-400 mb-3" size={36} />
          <h3 className="text-xl font-bold">Notas creadas</h3>
          <p className="text-gray-400">{user?.notesCount || 0} notas</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/60 rounded-2xl p-6 shadow-lg border border-gray-700"
        >
          <User className="text-blue-400 mb-3" size={36} />
          <h3 className="text-xl font-bold">Nombre</h3>
          <p className="text-gray-400">{user?.name || "No definido"}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/60 rounded-2xl p-6 shadow-lg border border-gray-700"
        >
          <Calendar className="text-pink-400 mb-3" size={36} />
          <h3 className="text-xl font-bold">Miembro desde</h3>
          <p className="text-gray-400">{user?.createdAt || "2025-01-01"}</p>
        </motion.div>
      </section>
    </div>
  );
}

export default ProfilePage;
