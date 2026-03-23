import type { Metadata } from "next";
import Navbar from '@/components/layout/Navbar';
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucas Portfolio",
  description: "Full Stack Developer Portfolio - Lucas 2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-screen flex flex-col font-sans bg-gradient-to-b from-white via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-black text-gray-900 dark:text-gray-100">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-black/50 backdrop-blur-sm py-12 mt-auto">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © 2026 Lucas. Made with Next.js 15, TypeScript & Tailwind CSS.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
