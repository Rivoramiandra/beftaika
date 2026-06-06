import React from "react";

function EducationSection() {
  const education = [
    {
      school: "ENI - École Nationale d'Informatique",
      degree: "Licence en Génie Logiciel",
      year: "2022 - 2025",
      description:
        "Formation en développement logiciel, bases de données, architecture web et projets pratiques en équipe.",
    },
    {
      school: "Lycée Technique",
      degree: "Baccalauréat Scientifique",
      year: "2021",
      description:
        "Base solide en mathématiques, algorithmique et logique informatique.",
    },
  ];

  return (
    <div className="bg-white border rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        🎓 Éducation
      </h2>

      <div className="space-y-6">

        {education.map((edu, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-500 pl-4"
          >

            <h3 className="text-lg font-semibold text-slate-800">
              {edu.school}
            </h3>

            <p className="text-blue-600 font-medium">
              {edu.degree}
            </p>

            <p className="text-sm text-slate-500 mb-2">
              {edu.year}
            </p>

            <p className="text-slate-600 text-sm leading-relaxed">
              {edu.description}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}

export default EducationSection;