function PersonalInfo() {
  const user = {
    fullname: "Rivo RAMIANDRA",
    email: "rivo@email.com",
    phone: "+261 34 00 000 00",
    city: "Antananarivo",
    country: "Madagascar",
  };

  return (
    <div className="bg-white border rounded-2xl p-6">

      <h2 className="text-xl font-bold mb-4">
        Informations personnelles
      </h2>

      <div className="space-y-3 text-slate-700">

        <p>
          <strong>Nom:</strong> {user.fullname}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Téléphone:</strong> {user.phone}
        </p>

        <p>
          <strong>Ville:</strong> {user.city}
        </p>

        <p>
          <strong>Pays:</strong> {user.country}
        </p>

      </div>

    </div>
  );
}

export default PersonalInfo;