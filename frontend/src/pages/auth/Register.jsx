import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    city: "",
    country: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation password
    if (form.password !== form.confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas ❌");
      return;
    }

    try {
      setLoading(true);

      const toastId = toast.loading("Création du compte...");

      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname: form.fullname,
          email: form.email,
          password: form.password,
          phone: form.phone,
          city: form.city,
          country: form.country,
        }),
      });

      const data = await res.json();

      toast.dismiss(toastId);

      if (!res.ok) {
        toast.error(data.message || "Erreur inscription ❌");
        return;
      }

      toast.success("Compte créé avec succès 🎉");

      setForm({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
        city: "",
        country: "",
      });

      setTimeout(() => {
        navigate("/login");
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
              Crée ton compte développeur
            </h1>

            <p className="text-slate-400 mb-8">
              Rejoins la communauté et construis ton portfolio.
            </p>

            <img src="/hero-dev.png" className="w-full max-w-xl" />
          </div>

          {/* FORM */}
          <div className="flex justify-center">
            <div className="w-[95%] max-w-2xl bg-white rounded-2xl p-10">

              <h2 className="text-3xl font-bold mb-6">
                Inscription
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* fullname + email */}
                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    name="fullname"
                    placeholder="Nom complet"
                    value={form.fullname}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                    required
                  />

                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                    required
                  />
                </div>

                {/* password */}
                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    name="password"
                    type="password"
                    placeholder="Mot de passe"
                    value={form.password}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                    required
                  />

                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirmation"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                    required
                  />
                </div>

                {/* phone + city */}
                <div className="grid md:grid-cols-2 gap-4">

                  <input
                    name="phone"
                    placeholder="Téléphone"
                    value={form.phone}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                  />

                  <input
                    name="city"
                    placeholder="Ville"
                    value={form.city}
                    onChange={handleChange}
                    className="border p-3 rounded-xl"
                  />
                </div>

                {/* country */}
                <input
                  name="country"
                  placeholder="Pays"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />

                {/* submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
                >
                  {loading ? "Création..." : "Créer mon compte"}
                </button>

              </form>

              <p className="text-center mt-6 text-slate-600">
                Déjà inscrit ?{" "}
                <Link to="/login" className="text-blue-600">
                  Se connecter
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;