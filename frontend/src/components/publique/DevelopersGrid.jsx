import { useRef } from "react";

const developers = [
  {
    id: 1,
    name: "Rivo RAMIANDRA",
    title: "Full Stack Developer",
    stack: "React / Node.js / PostgreSQL",
  },
  {
    id: 2,
    name: "Rakoto",
    title: "Frontend Developer",
    stack: "Vue.js / Tailwind CSS",
  },
  {
    id: 3,
    name: "Jean",
    title: "Backend Developer",
    stack: "Django / PostgreSQL",
  },
  {
    id: 4,
    name: "Sarah",
    title: "DevOps Engineer",
    stack: "Docker / Kubernetes",
  },
  {
    id: 5,
    name: "Mike",
    title: "Mobile Developer",
    stack: "Flutter / Firebase",
  },
];

function DevelopersGrid() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -400,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 400,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="developers"
      className="bg-slate-950 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            🌟 Talents & Créateurs
          </span>

          <h2 className="text-4xl font-bold text-white mb-4">
            Découvrez des développeurs talentueux
          </h2>

          <p className="text-slate-400 max-w-3xl mx-auto">
            Explorez les portfolios des développeurs,
            découvrez leurs compétences et trouvez les
            meilleurs talents pour vos projets.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-end gap-4 mb-8">

          <button
            onClick={scrollLeft}
            className="
              w-12 h-12
              rounded-full
              bg-slate-900
              border border-slate-700
              text-white
              hover:bg-blue-600
              transition
            "
          >
            ←
          </button>

          <button
            onClick={scrollRight}
            className="
              w-12 h-12
              rounded-full
              bg-slate-900
              border border-slate-700
              text-white
              hover:bg-blue-600
              transition
            "
          >
            →
          </button>

        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="
            flex
            gap-8
            overflow-x-hidden
            scroll-smooth
          "
        >
          {developers.map((dev) => (
            <div
              key={dev.id}
              className="
                min-w-[340px]
                bg-slate-900
                border border-slate-800
                rounded-3xl
                p-8
                hover:border-blue-500
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mb-6">
                {dev.name.charAt(0)}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {dev.name}
              </h3>

              <p className="text-blue-400 mb-4">
                {dev.title}
              </p>

              <p className="text-slate-400 mb-6">
                {dev.stack}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {dev.stack.split("/").map((tech, index) => (
                  <span
                    key={index}
                    className="
                      px-3 py-1
                      rounded-full
                      bg-slate-800
                      text-slate-300
                      text-sm
                    "
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>

              <button
                className="
                  w-full
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-3
                  rounded-xl
                  font-medium
                  transition
                "
              >
                Voir le portfolio
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <h3 className="text-3xl font-bold text-white mb-4">
            Vous êtes développeur ?
          </h3>

          <p className="text-slate-400 mb-8">
            Créez votre portfolio professionnel et faites
            découvrir vos projets au monde entier.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition">
            Créer mon portfolio
          </button>
        </div>

      </div>
    </section>
  );
}

export default DevelopersGrid;