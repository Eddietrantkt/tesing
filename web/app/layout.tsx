import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HotelInsight | Architectural Analytics Dashboard",
  description:
    "Aspect-based hotel review summarization with pipeline-level evidence tracing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--surface-bright)] text-[var(--on-surface)] antialiased">
        {children}
      </body>
    </html>
  );
}
