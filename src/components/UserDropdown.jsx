import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";

function UserDropdown({ user, logout, dropdownOpen, anchorRef, closeDropdown }) {
  const [position, setPosition] = useState({ top: 0, right: 0 });
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target)
      ) {
        closeDropdown();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [anchorRef, closeDropdown]);

  useEffect(() => {
    if (dropdownOpen && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 4,
        right: window.innerWidth - rect.right,
      });
    }
  }, [dropdownOpen, anchorRef]);

  if (!dropdownOpen) return null;

  return createPortal(
    <div
      ref={dropdownRef}
      style={{ top: `${position.top}px`, right: `${position.right}px` }}
      className="fixed w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-[999]" // <-- Cambia el z-index a un valor muy alto
    >
      <Link
        to="/profile"
        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        onClick={closeDropdown}
      >
        Perfil
      </Link>
      <button
        onClick={() => {
          logout();
          closeDropdown();
        }}
        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        Cerrar Sesión
      </button>
    </div>,
    document.body
  );
}

export default UserDropdown;
