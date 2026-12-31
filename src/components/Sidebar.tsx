"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/vision", label: "Vision Board", icon: "🔮" },
  { href: "/media", label: "Moje media", icon: "🖼️" },
  { href: "/mentor", label: "AI Mentor", icon: "🤖" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-[#0f1419] border-r border-[#1f2937] flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-[#1f2937]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-lg">
            A
          </div>
          <span className="text-xl font-semibold tracking-tight">
            Alfuture<span className="text-emerald-400">life</span>
          </span>
        </Link>
        <p className="text-xs text-gray-500 mt-1">Your future starts today</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 px-3">
          Your Personal Evolution
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-gray-400 hover:bg-[#1f2937] hover:text-gray-200"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-[#1f2937]">
        <div className="bg-[#111827] rounded-xl p-4">
          <p className="text-sm font-medium text-gray-200">Twoja przyszłość</p>
          <p className="text-xs text-gray-500 mt-1">
            Testujesz na sobie. MVP w budowie.
          </p>
        </div>
      </div>
    </aside>
  );
}
