import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const toastId = toast.loading("Connexion en cours...");

      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      toast.dismiss(toastId);

      if (!res.ok) {
        toast.error(data.message || "Erreur login ❌");
        return;
      }

      // 🔐 STOCKAGE TOKEN
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Connexion réussie 🎉");

      setTimeout(() => {
        navigate("/profile");
      }, 1000);

    } catch (err) {
      toast.error("Erreur serveur ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 min-h-screen items-center gap-16">

          {/* LEFT */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 mb-6">
              🚀 DevPortfolio
            </span>

            <h1 className="text-5xl font-bold text-white mb-6">
              Connexion développeur
            </h1>

            <p className="text-slate-400 mb-8">
              Accédez à votre espace personnel.
            </p>

            <img src="/hero-dev.png" className="w-full max-w-xl" />
          </div>

          {/* FORM */}
          <div className="flex justify-center">

            <div className="w-full max-w-sm bg-white rounded-2xl p-8">

              <h2 className="text-3xl font-bold mb-6">
                Connexion
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* EMAIL */}
                <div>
                  <label className="block mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl"
                    placeholder="email@example.com"
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block mb-2">Mot de passe</label>
                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl"
                    placeholder="********"
                    required
                  />
                </div>

                {/* OPTIONS */}
                <div className="flex justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Se souvenir
                  </label>

                  <a href="#" className="text-blue-600">
                    Mot de passe oublié ?
                  </a>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
                >
                  {loading ? "Connexion..." : "Se connecter"}
                </button>

              </form>

              <p className="text-center mt-6 text-slate-600">
                Pas de compte ?{" "}
                <Link to="/register" className="text-blue-600">
                  S'inscrire
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;