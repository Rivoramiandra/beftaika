function SkillsSection() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

      <h2 className="text-white text-2xl font-bold mb-6">
        Compétences
      </h2>

      <input
        type="text"
        placeholder="React"
        className="w-full bg-slate-800 p-3 rounded-xl mb-4"
      />

      <input
        type="number"
        placeholder="90"
        className="w-full bg-slate-800 p-3 rounded-xl mb-4"
      />

      <button className="bg-blue-600 px-5 py-3 rounded-xl text-white">
        Ajouter
      </button>

    </div>
  );
}

export default SkillsSection;