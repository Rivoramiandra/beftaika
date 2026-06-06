function ProfileHeader() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8">

      <div className="flex flex-col md:flex-row items-center gap-8">

        {/* Photo */}
        <div className="relative">

          <img
            src="/profile.png"
            alt="Profile"
            className="
              w-32
              h-32
              rounded-full
              object-cover
              border-4
              border-blue-100
            "
          />

          <button
            className="
              absolute
              bottom-0
              right-0
              bg-blue-600
              text-white
              w-9
              h-9
              rounded-full
              flex
              items-center
              justify-center
              hover:bg-blue-700
              transition
            "
          >
            ✎
          </button>

        </div>

        {/* Informations */}
        <div className="flex-1 text-center md:text-left">

          <h1 className="text-4xl font-bold text-slate-900">
            Rivo RAMIANDRA
          </h1>

          <p className="text-blue-600 font-medium text-lg mt-2">
            Développeur Full Stack & DevOps
          </p>

          <p className="text-slate-500 mt-4 max-w-2xl">
            Passionné par le développement web moderne,
            l'automatisation, le Cloud Computing et les
            pratiques DevOps. Je conçois des applications
            performantes avec React, Node.js, PostgreSQL,
            Docker et Kubernetes.
          </p>

          {/* Informations rapides */}
          <div className="flex flex-wrap gap-6 mt-6 text-sm text-slate-600">

            <span>📍 Antananarivo, Madagascar</span>

            <span>📧 rivo@email.com</span>

            <span>💼 Disponible en freelance</span>

          </div>

        </div>

        {/* Bouton */}
        <button
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-medium
            transition
          "
        >
          Modifier le profil
        </button>

      </div>

    </div>
  );
}

export default ProfileHeader;