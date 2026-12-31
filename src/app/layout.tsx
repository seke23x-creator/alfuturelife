import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfuturelife – Twoja przyszłość zaczyna się dziś",
  description: "Wizualizuj siebie za 1–5 lat i buduj dyscyplinę z AI mentorem",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="min-h-screen antialiased bg-[#0b0f14] text-white">
        {children}
      </body>
    </html>
  );
}
