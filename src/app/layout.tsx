import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Conflict Map — Explore Active Conflicts Worldwide",
  description:
    "An interactive world map platform for exploring active conflicts around the globe. View conflict data, latest news from recognized sources, country statistics, and military information with full source transparency.",
  keywords: [
    "conflict map",
    "world conflicts",
    "war tracker",
    "geopolitics",
    "conflict data",
    "ACLED",
    "UCDP",
  ],
  openGraph: {
    title: "Global Conflict Map",
    description: "Explore active conflicts worldwide with transparent, multi-source data.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
