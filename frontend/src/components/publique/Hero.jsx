import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      id="home"
      className="bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Contenu */}
          <div>

            <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
              🚀 Plateforme de Portfolios Développeurs
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Mettez en valeur vos
              <span className="text-blue-500">
                {" "}compétences
              </span>
              {" "}et trouvez de nouvelles opportunités
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl">
              Créez votre portfolio professionnel, présentez vos projets,
              partagez vos compétences et connectez-vous avec des recruteurs,
              clients et autres développeurs.
            </p>

            <div className="flex flex-wrap gap-4">

              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
              >
                Commencer maintenant
              </Link>

              <Link
                to="/login"
                className="border border-slate-700 hover:border-blue-500 px-6 py-3 rounded-xl font-semibold transition"
              >
                Se connecter
              </Link>

            </div>

            {/* Statistiques */}
            <div className="flex gap-10 mt-12">

              <div>
                <h3 className="text-3xl font-bold text-blue-500">
                  100+
                </h3>
                <p className="text-slate-400">
                  Développeurs
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-500">
                  500+
                </h3>
                <p className="text-slate-400">
                  Projets publiés
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-blue-500">
                  50+
                </h3>
                <p className="text-slate-400">
                  Technologies
                </p>
              </div>

            </div>

          </div>

          {/* Illustration */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 rounded-full"></div>

              <img
                src="/hero-dev.png"
                alt="Développeurs"
                className="relative w-full max-w-lg"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;