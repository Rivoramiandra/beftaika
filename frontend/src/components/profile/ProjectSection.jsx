import React from "react";

function ProjectSection() {
  const projects = [
    {
      title: "DevPortfolio SaaS",
      description:
        "Plateforme de création de portfolio pour développeurs avec React, Node.js et PostgreSQL.",
      tech: ["React", "Node.js", "PostgreSQL"],
      status: "En cours",
    },
    {
      title: "AIS Connexion",
      description:
        "Système de gestion d’accès internet avec authentification, sessions et gestion des utilisateurs.",
      tech: ["Laravel", "PostgreSQL", "MikroTik"],
      status: "Terminé",
    },
    {
      title: "SADEX APIPA",
      description:
        "Application de gestion des descentes terrain et infractions avec cartographie et rapports PDF.",
      tech: ["React", "Node.js", "PostGIS"],
      status: "Production",
    },
  ];

  return (
    <div className="bg-white border rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        📁 Projets
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {projects.map((project, index) => (
          <div
            key={index}
            className="border rounded-xl p-5 hover:shadow-md transition bg-slate-50"
          >

            {/* TITLE */}
            <h3 className="text-lg font-semibold text-slate-800">
              {project.title}
            </h3>

            {/* STATUS */}
            <span
              className={`text-xs px-2 py-1 rounded-full inline-block mt-2 ${
                project.status === "Terminé"
                  ? "bg-green-100 text-green-600"
                  : project.status === "Production"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {project.status}
            </span>

            {/* DESCRIPTION */}
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {project.description}
            </p>

            {/* TECH */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded-md"
                >
                  {t}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default ProjectSection;