import React from "react";

function CertificateSection() {
  const certificates = [
    {
      title: "React Developer Certification",
      issuer: "Meta (Facebook)",
      year: "2025",
      description:
        "Certification en développement React moderne : hooks, state management et bonnes pratiques.",
    },
    {
      title: "Node.js Backend Development",
      issuer: "OpenClassrooms",
      year: "2024",
      description:
        "Formation backend avec Node.js, Express, API REST et authentification JWT.",
    },
    {
      title: "Database Design & PostgreSQL",
      issuer: "Udemy",
      year: "2024",
      description:
        "Modélisation de bases de données relationnelles et optimisation SQL avec PostgreSQL.",
    },
  ];

  return (
    <div className="bg-white border rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-6">
        🏆 Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        {certificates.map((cert, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 hover:shadow-md transition bg-slate-50"
          >

            <h3 className="text-lg font-semibold text-slate-800">
              {cert.title}
            </h3>

            <p className="text-blue-600 font-medium">
              {cert.issuer}
            </p>

            <p className="text-xs text-slate-500 mb-2">
              {cert.year}
            </p>

            <p className="text-sm text-slate-600">
              {cert.description}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}

export default CertificateSection;