import type { Metadata } from "next";
import { PrefetchCrossZoneLinks } from "@turbo-microfrontends/sdk/next/client";

export const metadata: Metadata = {
  title: "Turbo Microfrontends — Web",
  description: "Main web application powered by turbo-microfrontends",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PrefetchCrossZoneLinks eagerness="moderate">
          <nav style={{ padding: "16px 24px", borderBottom: "1px solid #eee", display: "flex", gap: "24px", alignItems: "center" }}>
            <strong>Turbo MFE</strong>
            <a href="/" style={{ color: "#0070f3", textDecoration: "none" }}>Home</a>
            <a href="/about" style={{ color: "#0070f3", textDecoration: "none" }}>About</a>
            <a href="/docs" data-zone="docs" style={{ color: "#0070f3", textDecoration: "none" }}>Docs ↗</a>
          </nav>
          <main style={{ padding: "24px" }}>
            {children}
          </main>
        </PrefetchCrossZoneLinks>
      </body>
    </html>
  );
}
