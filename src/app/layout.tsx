import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Live Fan Wall",
  description: "Join the live fan wall!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-slate-900 text-slate-50 flex flex-col">
        <main className="flex-grow w-full max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
