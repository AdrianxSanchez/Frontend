import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar2() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-black to-gray-900 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Menú móvil */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none"
            >
              {menuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>

          {/* Logo + Links */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex flex-shrink-0 items-center text-purple-400 font-bold text-xl">
              🌊 FAPPSC
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-6">
              <a href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Home
              </a>
              <a href="/about" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                About
              </a>
              <a href="/notes" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                Notas
              </a>
            </div>
          </div>

          {/* Avatar + Dropdown */}
          <div className="relative ml-3">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {user?.avatar ? (
                <img className="h-10 w-10 rounded-full" src={user.avatar} alt="avatar" />
              ) : (
                <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                  {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
                </div>
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  <a href="/profile" className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700">
                    Perfil
                  </a>
                  <a href="/settings" className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700">
                    Configuración
                  </a>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700"
                  >
                    Cerrar sesión
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Menú móvil expandido */}
      {menuOpen && (
        <div className="sm:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3">
            <a href="/" className="block rounded-md px-3 py-2 text-gray-300 hover:text-white">
              Home
            </a>
            <a href="/about" className="block rounded-md px-3 py-2 text-gray-300 hover:text-white">
              About
            </a>
            <a href="/notes" className="block rounded-md px-3 py-2 text-gray-300 hover:text-white">
              Notas
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar2;
