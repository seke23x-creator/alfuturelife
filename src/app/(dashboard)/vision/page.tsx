export default function VisionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Vision Board</h1>
        <p className="text-gray-400 mt-1">
          Twoja oś czasu 1–5 lat. Tutaj będą pojawiać się Twoje media przypisane do konkretnych lat.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {[1, 2, 3, 4, 5].map((year) => (
          <button
            key={year}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              year === 1
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-[#111827] text-gray-400 border border-[#1f2937] hover:border-gray-600"
            }`}
          >
            Rok {year}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">
              Biznes
            </span>
            <span className="text-xs text-gray-500">2027 VISION</span>
          </div>
          <div className="aspect-video bg-[#0b0f14] rounded-xl flex items-center justify-center text-gray-600 mb-4">
            Brak mediów – dodaj w „Moje media”
          </div>
          <h3 className="font-semibold text-white">Zbuduj biznes. Zbuduj wolność.</h3>
          <p className="text-sm text-gray-400 mt-1">
            Tutaj pojawi się Twoja wizualizacja.
          </p>
        </div>

        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded">
              Zdrowie
            </span>
            <span className="text-xs text-gray-500">2027 VISION</span>
          </div>
          <div className="aspect-video bg-[#0b0f14] rounded-xl flex items-center justify-center text-gray-600 mb-4">
            Brak mediów – dodaj w „Moje media”
          </div>
          <h3 className="font-semibold text-white">Silniejsze ciało. Jaśniejszy umysł.</h3>
          <p className="text-sm text-gray-400 mt-1">
            Tutaj pojawi się Twoja wizualizacja.
          </p>
        </div>
      </div>
    </div>
  );
}
