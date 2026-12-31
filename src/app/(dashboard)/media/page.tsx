"use client";

import { useState } from "react";

type MediaItem = {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  year: number | null;
  area: string | null;
  isOwn: boolean;
};

const mockMedia: MediaItem[] = [
  {
    id: "1",
    type: "image",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    title: "Ja za 2 lata – biznes",
    year: 2,
    area: "business",
    isOwn: true,
  },
  {
    id: "2",
    type: "image",
    url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400",
    title: "Zdrowie – rok 1",
    year: 1,
    area: "health",
    isOwn: true,
  },
];

const areas = [
  { value: "business", label: "Biznes" },
  { value: "health", label: "Zdrowie" },
  { value: "relationships", label: "Relacje" },
  { value: "finance", label: "Finanse" },
  { value: "career", label: "Kariera" },
  { value: "other", label: "Inne" },
];

export default function MediaPage() {
  const [media, setMedia] = useState<MediaItem[]>(mockMedia);
  const [showUpload, setShowUpload] = useState(false);
  const [title, setTitle] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [area, setArea] = useState("");
  const [url, setUrl] = useState("");

  const handleAdd = () => {
    if (!url || !title) return;

    const newItem: MediaItem = {
      id: Date.now().toString(),
      type: url.includes("video") || url.endsWith(".mp4") ? "video" : "image",
      url,
      title,
      year: year === "" ? null : Number(year),
      area: area || null,
      isOwn: true,
    };

    setMedia([newItem, ...media]);
    setShowUpload(false);
    setTitle("");
    setYear("");
    setArea("");
    setUrl("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Moje media</h1>
          <p className="text-gray-400 mt-1">
            Wrzuć tutaj zdjęcia i wideo wygenerowane w Kling, Gemini lub gdziekolwiek indziej.
          </p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors"
        >
          + Dodaj media
        </button>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6 w-full max-w-md space-y-4">
            <h2 className="text-xl font-semibold text-white">Dodaj własne media</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Link do zdjęcia / wideo</label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#0b0f14] border border-[#1f2937] rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Na razie wklej link (później dodamy bezpośredni upload plików)
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Tytuł</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="np. Ja za 3 lata – zdrowie"
                className="w-full bg-[#0b0f14] border border-[#1f2937] rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Rok</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value === "" ? "" : Number(e.target.value))}
                  className="w-full bg-[#0b0f14] border border-[#1f2937] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="">Bez roku</option>
                  {[1, 2, 3, 4, 5].map((y) => (
                    <option key={y} value={y}>
                      Rok {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Obszar</label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-[#0b0f14] border border-[#1f2937] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="">Bez obszaru</option>
                  {areas.map((a) => (
                    <option key={a.value} value={a.value}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 px-4 py-2 border border-[#1f2937] text-gray-300 rounded-lg hover:bg-[#1f2937]"
              >
                Anuluj
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium"
              >
                Dodaj
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media grid */}
      {media.length === 0 ? (
        <div className="bg-[#111827] border border-dashed border-[#1f2937] rounded-2xl p-16 text-center">
          <div className="text-4xl mb-4">🖼️</div>
          <h3 className="text-lg font-medium text-white mb-2">Brak mediów</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Wrzuć tutaj zdjęcia i wideo, które wygenerowałeś w Kling AI, Gemini lub innych narzędziach.
            Potem przypiszesz je do konkretnych lat i obszarów życia.
          </p>
          <button
            onClick={() => setShowUpload(true)}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium"
          >
            Dodaj pierwsze media
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="bg-[#111827] border border-[#1f2937] rounded-2xl overflow-hidden group"
            >
              <div className="aspect-video bg-[#0b0f14] relative">
                {item.type === "image" ? (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    🎬 Wideo
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  {item.isOwn && (
                    <span className="px-2 py-0.5 bg-black/60 text-xs text-white rounded">
                      Własne
                    </span>
                  )}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-white truncate">{item.title}</h3>
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                  {item.year && (
                    <span className="px-2 py-0.5 bg-[#1f2937] rounded">Rok {item.year}</span>
                  )}
                  {item.area && (
                    <span className="px-2 py-0.5 bg-[#1f2937] rounded capitalize">
                      {item.area}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
