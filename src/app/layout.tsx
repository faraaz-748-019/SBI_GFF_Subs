import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "SBI Sarathi - Agentic Co-Pilot",
  description: "Proactive life-event co-pilot for banking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="container" style={{ flex: 1, padding: '2rem 1rem' }}>
          {children}
        </main>
        <footer style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Synthetic Demo Data — Not a Real SBI Product
        </footer>
      </body>
    </html>
  );
}
