import { redirect } from "next/navigation";

// Tymczasowo przekierowujemy na dashboard (route group)
// W Next.js App Router page w (dashboard) powinien być dostępny na /
// ale na wszelki wypadek robimy jawny root.

export default function RootPage() {
  // Na razie prosta strona główna, żeby nie było 404
  return (
    <div className="min-h-screen bg-[#0b0f14] text-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Alfuturelife</h1>
        <p className="text-gray-400">Aplikacja się ładuje...</p>
        <a href="/onboarding" className="inline-block px-6 py-3 bg-emerald-500 rounded-xl">
          Zacznij
        </a>
      </div>
    </div>
  );
}
