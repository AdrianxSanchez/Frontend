import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const { signin, isAuthenticated, errors: loginErrors } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated]);

  const onSubmit = handleSubmit(async (values) => {
    await signin(values);
  });

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-purple-950 to-black overflow-hidden">
      <div className="absolute inset-0 -z-10 animate-gradient">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_#6d28d9,_transparent_40%)] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_#9333ea,_transparent_40%)] opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">Inicia sesión</h1>

        {loginErrors && loginErrors.length > 0 && loginErrors.map((error, i) => (
          <p key={i} className="text-red-400 text-sm text-center mb-2">{error}</p>
        ))}

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="tuemail@correo.com"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">El email es requerido</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300">Contraseña</label>
            <input
              type="password"
              {...register("password", { required: true })}
              placeholder="********"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">La contraseña es requerida</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-lg hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="text-center text-gray-400 mt-4">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-purple-400 hover:text-purple-300">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
