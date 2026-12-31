"use client";

import { useState } from "react";

export default function MentorPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Cześć. Jestem Twoim mentorem. Pomagam utrzymać dyscyplinę i iść w kierunku, który sobie wyznaczyłeś. O czym chcesz dzisiaj porozmawiać?",
    },
  ]);
  const [input, setInput] = useState("");

  const quickActions = [
    "Loguję dzisiejszy sukces",
    "Mam problem z dyscypliną",
    "Podsumuj mój tydzień",
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      {
        role: "assistant",
        content:
          "To wersja mock. Jak podłączymy prawdziwy AI (Grok), będę pamiętał Twoje cele i dawał konkretne rady. Na razie testujemy interfejs.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">AI Mentor</h1>
        <p className="text-gray-400 mt-1">
          Twój osobisty mentor dyscypliny. Jeden rozmowa na raz.
        </p>
      </div>

      <div className="flex-1 bg-[#111827] border border-[#1f2937] rounded-2xl flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === "user"
                    ? "bg-emerald-500 text-white"
                    : "bg-[#0b0f14] text-gray-200 border border-[#1f2937]"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="px-6 pb-3 flex gap-2 flex-wrap">
          {quickActions.map((action) => (
            <button
              key={action}
              onClick={() => setInput(action)}
              className="text-xs px-3 py-1.5 bg-[#0b0f14] border border-[#1f2937] rounded-full text-gray-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
            >
              {action}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-[#1f2937]">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="O czym chcesz porozmawiać?"
              className="flex-1 bg-[#0b0f14] border border-[#1f2937] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500"
            />
            <button
              onClick={handleSend}
              className="px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors"
            >
              Wyślij
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
