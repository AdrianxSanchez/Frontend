import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Bienvenido 🚀</h1>
      {user ? (
        <div>
          <p>Usuario: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      ) : (
        <p>Sesión dummy activa</p>
      )}
      <button
        onClick={logout}
        className="bg-red-500 text-white mt-4 py-2 px-4 rounded"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
