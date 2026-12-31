"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const areas = [
  { id: "business", label: "Biznes / Praca", icon: "💼" },
  { id: "health", label: "Zdrowie", icon: "💪" },
  { id: "relationships", label: "Relacje", icon: "❤️" },
  { id: "finance", label: "Finanse", icon: "💰" },
  { id: "personal", label: "Rozwój osobisty", icon: "🌱" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [goals, setGoals] = useState<Record<string, string>>({});

  const toggleArea = (id: string) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleFinish = () => {
    // Zapisujemy profil i robimy twarde przekierowanie (pełne odświeżenie)
    localStorage.setItem(
      "alfuturelife_profile",
      JSON.stringify({ name, selectedAreas, goals })
    );
    window.location.href = window.location.origin + "/";
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full ${
                s <= step ? "bg-emerald-500" : "bg-[#1f2937]"
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white">Jak masz na imię?</h1>
              <p className="text-gray-400 mt-2">
                Będę Cię tak nazywał w aplikacji.
              </p>
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Twoje imię..."
              className="w-full bg-[#111827] border border-[#1f2937] rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-emerald-500"
              autoFocus
            />
            <button
              onClick={() => name.trim() && setStep(2)}
              disabled={!name.trim()}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white rounded-xl font-medium transition-colors"
            >
              Dalej
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Jakie obszary życia chcesz rozwijać?
              </h1>
              <p className="text-gray-400 mt-2">Wybierz te, które są dla Ciebie ważne.</p>
            </div>
            <div className="space-y-3">
              {areas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => toggleArea(area.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                    selectedAreas.includes(area.id)
                      ? "bg-emerald-500/10 border-emerald-500/40 text-white"
                      : "bg-[#111827] border-[#1f2937] text-gray-300 hover:border-gray-600"
                  }`}
                >
                  <span className="text-2xl">{area.icon}</span>
                  <span className="font-medium">{area.label}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => selectedAreas.length > 0 && setStep(3)}
              disabled={selectedAreas.length === 0}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white rounded-xl font-medium transition-colors"
            >
              Dalej
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Co chcesz osiągnąć?
              </h1>
              <p className="text-gray-400 mt-2">
                Napisz krótko swoje cele (możesz później edytować).
              </p>
            </div>
            <div className="space-y-4">
              {selectedAreas.map((areaId) => {
                const area = areas.find((a) => a.id === areaId);
                return (
                  <div key={areaId}>
                    <label className="block text-sm text-gray-400 mb-1">
                      {area?.icon} {area?.label}
                    </label>
                    <textarea
                      value={goals[areaId] || ""}
                      onChange={(e) =>
                        setGoals((prev) => ({ ...prev, [areaId]: e.target.value }))
                      }
                      placeholder={`Np. za 3 lata chcę...`}
                      rows={2}
                      className="w-full bg-[#111827] border border-[#1f2937] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 resize-none"
                    />
                  </div>
                );
              })}
            </div>
            <button
              onClick={handleFinish}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors"
            >
              Zacznijmy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
