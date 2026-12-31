import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-emerald-400 text-sm font-medium mb-1">
            A LITTLE BETTER, EVERY DAY
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Twoja przyszłość zaczyna się dziś
          </h1>
          <p className="text-gray-400 mt-2">
            Zobacz kim możesz się stać. Zrób jeden krok bliżej.
          </p>
        </div>
        <Link
          href="/onboarding"
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          Ustaw cele
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              🔥
            </div>
            <div>
              <p className="text-sm text-gray-400">Spójność</p>
              <p className="text-xl font-semibold text-white">1 / 3 nawyki</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Dzisiejszy check-in</p>
        </div>

        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              ✨
            </div>
            <div>
              <p className="text-sm text-gray-400">Wizje przyszłości</p>
              <p className="text-xl font-semibold text-white">0 możliwości</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Dodaj własne media</p>
        </div>

        <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              🎯
            </div>
            <div>
              <p className="text-sm text-gray-400">Twoja podróż</p>
              <p className="text-xl font-semibold text-white">5 lat</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">Jeden wyraźny kierunek</p>
        </div>
      </div>

      {/* Quote */}
      <div className="bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-2xl p-6">
        <p className="text-sm text-emerald-400 mb-2">YOUR DAILY PERSPECTIVE</p>
        <p className="text-lg text-gray-200 italic">
          „Najlepszym sposobem na przewidzenie przyszłości jest jej stworzenie.”
        </p>
        <p className="text-sm text-gray-500 mt-2">Jeden mały krok na raz.</p>
      </div>

      {/* Timeline preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Twoja oś czasu</h2>
          <Link
            href="/vision"
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            Zobacz Vision Board →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[1, 2, 3, 4, 5].map((year) => (
            <div
              key={year}
              className="bg-[#111827] border border-[#1f2937] rounded-xl p-4 hover:border-emerald-500/30 transition-colors"
            >
              <p className="text-xs text-gray-500 mb-1">Rok {year}</p>
              <p className="text-sm font-medium text-gray-300">
                {year === 1
                  ? "Fundamenty"
                  : year === 2
                  ? "Rozpęd"
                  : year === 3
                  ? "Przełom"
                  : year === 4
                  ? "Stabilizacja"
                  : "Wolność"}
              </p>
              <div className="mt-3 h-20 bg-[#0b0f14] rounded-lg flex items-center justify-center text-gray-600 text-xs">
                Brak mediów
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/media"
          className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6 hover:border-emerald-500/40 transition-colors group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              🖼️
            </div>
            <div>
              <h3 className="font-semibold text-white">Moje media</h3>
              <p className="text-sm text-gray-400">
                Wrzuć zdjęcia i wideo z Kling / Gemini
              </p>
            </div>
          </div>
        </Link>

        <Link
          href="/mentor"
          className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6 hover:border-emerald-500/40 transition-colors group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              🤖
            </div>
            <div>
              <h3 className="font-semibold text-white">AI Mentor</h3>
              <p className="text-sm text-gray-400">
                Porozmawiaj o celach i dyscyplinie
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
