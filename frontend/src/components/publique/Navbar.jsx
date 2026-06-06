import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-white"
          >
            Dev<span className="text-blue-500">Portfolio</span>
          </Link>

          {!isAuthPage ? (
            <>
              {/* Menu */}
              <ul className="hidden md:flex items-center gap-8 text-slate-300">
                <li>
                  <a
                    href="#home"
                    className="hover:text-blue-500 transition"
                  >
                    Accueil
                  </a>
                </li>

                <li>
                  <a
                    href="#about"
                    className="hover:text-blue-500 transition"
                  >
                    À propos
                  </a>
                </li>

                <li>
                  <a
                    href="#contact"
                    className="hover:text-blue-500 transition"
                  >
                    Contact
                  </a>
                </li>
              </ul>

              {/* Boutons */}
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-5 py-2 text-slate-300 hover:text-white transition"
                >
                  Se connecter
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
                >
                  S'inscrire
                </Link>
              </div>
            </>
          ) : (
            <Link
              to="/"
              className="text-slate-300 hover:text-white transition"
            >
              ← Retour à l'accueil
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;