"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [hasProfile, setHasProfile] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("alfuturelife_profile");
      if (raw) {
        const profile = JSON.parse(raw);
        if (profile?.name) {
          setName(profile.name);
          setHasProfile(true);
        }
      }
    } catch (e) {}
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0f14] text-white flex items-center justify-center">
        <p className="text-gray-400">Ładowanie...</p>
      </div>
    );
  }

  // Jeśli użytkownik już przeszedł onboarding → pokaż dashboard
  if (hasProfile) {
    return (
      <div className="min-h-screen bg-[#0b0f14] text-white">
        <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
          <div>
            <p className="text-emerald-400 text-sm font-medium mb-1">
              A LITTLE BETTER, EVERY DAY
            </p>
            <h1 className="text-3xl md:text-4xl font-bold">
              Cześć, {name} 👋
            </h1>
            <p className="text-gray-400 mt-2">
              Twoja przyszłość zaczyna się dziś. Zobacz kim możesz się stać.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/vision"
              className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-2xl mb-2">🔮</div>
              <h2 className="font-semibold text-lg">Vision Board</h2>
              <p className="text-gray-400 text-sm mt-1">
                Twoja wizja przyszłości na 1–5 lat
              </p>
            </Link>

            <Link
              href="/media"
              className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-2xl mb-2">🖼️</div>
              <h2 className="font-semibold text-lg">Moje media</h2>
              <p className="text-gray-400 text-sm mt-1">
                Zdjęcia i wideo z Kling / Gemini
              </p>
            </Link>

            <Link
              href="/mentor"
              className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-2xl mb-2">🤖</div>
              <h2 className="font-semibold text-lg">AI Mentor</h2>
              <p className="text-gray-400 text-sm mt-1">
                Codzienna motywacja i analiza postępów
              </p>
            </Link>

            <Link
              href="/onboarding"
              className="bg-[#111827] border border-[#1f2937] rounded-2xl p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="text-2xl mb-2">✏️</div>
              <h2 className="font-semibold text-lg">Edytuj cele</h2>
              <p className="text-gray-400 text-sm mt-1">
                Zmień obszary i cele
              </p>
            </Link>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("alfuturelife_profile");
              window.location.reload();
            }}
            className="text-sm text-gray-500 hover:text-gray-300"
          >
            Zresetuj profil (test)
          </button>
        </div>
      </div>
    );
  }

  // Brak profilu → landing
  return (
    <div className="min-h-screen bg-[#0b0f14] text-white flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-4xl font-bold">Alfuturelife</h1>
        <p className="text-gray-400">
          Wizualizuj siebie za 1–5 lat.<br />
          Buduj dyscyplinę z AI mentorem.
        </p>
        <Link
          href="/onboarding"
          className="inline-block px-8 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-medium transition-colors"
        >
          Zacznij
        </Link>
      </div>
    </div>
  );
}
