// src/components/Navbar.jsx
import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import UserDropdown from "./UserDropdown";
import { NotebookPen, LogOut } from "lucide-react";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const closeDropdown = () => setDropdownOpen(false);

  return (
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {menuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img
                className="h-8 w-auto"
                src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="Logo"
              />
              <span className="ml-2 text-white font-bold text-lg">FAPPSC</span>
            </Link>
          </div>

          <div className="hidden sm:flex sm:space-x-6">
            <Link
              to="/"
              className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/notes"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1"
                >
                  <NotebookPen size={18}/> Mis Notas
                </Link>
                <Link
                  to="/add-note"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1"
                >
                  <NotebookPen size={18}/> Nueva Nota
                </Link>
              </>
            )}
          </div>

          <div className="relative">
            {isAuthenticated ? (
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <img
                  className="h-10 w-10 rounded-full border-2 border-indigo-500"
                  src={`https://ui-avatars.com/api/?name=${user.username}&background=4f46e5&color=fff`}
                  alt="avatar"
                />
              </button>
            ) : (
              <div className="flex space-x-4">
                <Link
                  to="/login"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Register
                </Link>
              </div>
            )}
            
            {isAuthenticated && (
              <UserDropdown
                user={user}
                logout={logout}
                dropdownOpen={dropdownOpen}
                closeDropdown={closeDropdown}
              />
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden px-2 pt-2 pb-3 space-y-1 bg-gray-900 z-40">
          <Link
            to="/"
            className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/notes"
                className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium flex items-center gap-1"
                onClick={() => setMenuOpen(false)}
              >
                <NotebookPen size={18}/> Mis Notas
              </Link>
              <Link
                to="/add-note"
                className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium flex items-center gap-1"
                onClick={() => setMenuOpen(false)}
              >
                <NotebookPen size={18}/> Nueva Nota
              </Link>
              <Link
                to="/profile"
                className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Perfil
              </Link>
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="w-full text-left text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium flex items-center gap-1"
              >
                <LogOut size={18}/> Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block text-gray-300 hover:text-white hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
