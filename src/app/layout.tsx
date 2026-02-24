import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AiFA Agent",
  description: "AI-Driven Account Intelligence & Prospecting Agent",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
