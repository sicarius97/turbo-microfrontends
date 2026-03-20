import type { Metadata } from "next";
import { PrefetchCrossZoneLinks } from "@turbo-microfrontends/sdk/next/client";

export const metadata: Metadata = {
  title: "Turbo Microfrontends — Docs",
  description: "Documentation application powered by turbo-microfrontends",
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PrefetchCrossZoneLinks eagerness="moderate">
          <nav style={{ padding: "16px 24px", borderBottom: "1px solid #eee", display: "flex", gap: "24px", alignItems: "center" }}>
            <strong>Turbo MFE — Docs</strong>
            <a href="/" data-zone="web" style={{ color: "#0070f3", textDecoration: "none" }}>← Home</a>
            <a href="/docs" style={{ color: "#0070f3", textDecoration: "none" }}>Docs</a>
            <a href="/docs/guides" style={{ color: "#0070f3", textDecoration: "none" }}>Guides</a>
          </nav>
          <main style={{ padding: "24px" }}>
            {children}
          </main>
        </PrefetchCrossZoneLinks>
      </body>
    </html>
  );
}
