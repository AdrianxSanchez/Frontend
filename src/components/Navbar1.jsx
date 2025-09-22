import { useState } from "react";

function Navbar1() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-black to-gray-900 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Botón del menú móvil */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {menuOpen ? (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 6h18M3 12h18m-18 6h18"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Logo + Links */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <img
                className="h-8 w-auto"
                src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="Logo"
              />
              <span className="ml-2 text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
                FAPPSC
              </span>
            </div>
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-6">
                <a
                  href="/"
                  className="rounded-md px-3 py-2 text-sm font-medium text-white hover:text-purple-400 transition"
                >
                  Home
                </a>
                <a
                  href="/about"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:text-purple-400 transition"
                >
                  About
                </a>
              </div>
            </div>
          </div>

          {/* Dropdown Login/Register */}
          <div className="relative ml-3 flex items-center gap-3">
            <a
              href="/login"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-600/20 hover:text-purple-300 transition"
            >
              Login
            </a>
            <a
              href="/register"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:scale-105 transition"
            >
              Register
            </a>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="sm:hidden" id="mobile-menu">
          <div className="space-y-1 px-2 pt-2 pb-3">
            <a
              href="/"
              className="block rounded-md px-3 py-2 text-base font-medium text-white hover:bg-gray-700 hover:text-purple-400 transition"
            >
              Home
            </a>
            <a
              href="/about"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-purple-400 transition"
            >
              About
            </a>
            <a
              href="/login"
              className="block rounded-md px-3 py-2 text-base font-medium text-purple-400 hover:bg-purple-600/20 transition"
            >
              Login
            </a>
            <a
              href="/register"
              className="block rounded-md px-3 py-2 text-base font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition"
            >
              Register
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar1;
