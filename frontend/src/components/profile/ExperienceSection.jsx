import React from "react";

function ExperienceSection() {
  const experiences = [
    {
      company: "Freelance",
      role: "Développeur Full Stack",
      year: "2024 - Présent",
      description:
        "Développement d'applications web modernes avec React, Node.js et PostgreSQL. Création de dashboards et APIs REST sécurisées.",
    },
    {
      company: "Projet académique ENI",
      role: "Développeur Backend",
      year: "2023 - 2024",
      description:
        "Conception et développement d’une application de gestion avec Node.js et PostgreSQL incluant authentification JWT.",
    },
    {
      company: "Stage entreprise locale",
      role: "Assistant développeur",
      year: "2023",
      description:
        "Maintenance de sites web, intégration frontend et amélioration UI/UX.",
    },
  ];

  return (
    <div className="bg-white border rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        💼 Expériences professionnelles
      </h2>

      <div className="space-y-6">

        {experiences.map((exp, index) => (
          <div
            key={index}
            className="relative pl-6 border-l-4 border-blue-500"
          >

            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1"></div>

            <h3 className="text-lg font-semibold text-slate-800">
              {exp.company}
            </h3>

            <p className="text-blue-600 font-medium">
              {exp.role}
            </p>

            <p className="text-sm text-slate-500 mb-2">
              {exp.year}
            </p>

            <p className="text-slate-600 text-sm leading-relaxed">
              {exp.description}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}

export default ExperienceSection;