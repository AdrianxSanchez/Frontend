// src/pages/NotesPage.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";

function NotesPage() {
  const [notes, setNotes] = useState([
    { id: 1, title: "Bienvenida", content: "Esta es tu primera nota 🎉" },
    { id: 2, title: "Recordatorio", content: "No olvides probar la animación ✨" },
  ]);

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: "Nueva Nota",
      content: "Escribe algo aquí...",
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="relative flex flex-col items-center min-h-screen bg-gradient-to-br from-black via-purple-950 to-black overflow-hidden p-6">
      {/* 🔹 Fondo animado */}
      <div className="absolute inset-0 -z-10 animate-gradient">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_#6d28d9,_transparent_40%)] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_#9333ea,_transparent_40%)] opacity-30 animate-pulse delay-1000"></div>
      </div>

      <h1 className="text-4xl font-bold text-white mb-6 animate-fade-in">
        Mis Notas
      </h1>

      {/* 🔹 Botón agregar nota */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={addNote}
        className="mb-6 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center gap-2"
      >
        <Plus size={18} />
        Nueva Nota
      </motion.button>

      {/* 🔹 Lista de notas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {notes.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-900/70 backdrop-blur-xl rounded-xl p-5 shadow-lg border border-gray-800 hover:shadow-purple-500/20 transition-all duration-300"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-semibold text-white">{note.title}</h2>
              <button
                onClick={() => deleteNote(note.id)}
                className="text-gray-400 hover:text-red-400 transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <p className="text-gray-300">{note.content}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔹 Animaciones personalizadas */}
      <style>
        {`
          @keyframes gradientMove {
            0% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(-20px, 20px) scale(1.1); }
            100% { transform: translate(0, 0) scale(1); }
          }
          .animate-gradient div {
            animation: gradientMove 10s infinite ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.8s ease-in-out forwards;
          }
        `}
      </style>
    </div>
  );
}

export default NotesPage;
