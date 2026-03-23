import type { Metadata } from "next";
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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-white text-black dark:bg-black dark:text-white">{children}</body>
    </html>
  );
}
