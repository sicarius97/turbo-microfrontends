import { Link } from "@turbo-microfrontends/sdk/next/client";

export default function DocsHome() {
  return (
    <div>
      <h1>Documentation</h1>
      <p>
        This is the <strong>docs</strong> zone — a separate Next.js application
        serving all <code>/docs/*</code> paths.
      </p>

      <div style={{ marginTop: "24px" }}>
        <h2>Sections</h2>
        <ul style={{ lineHeight: "2" }}>
          <li>
            <Link href="/docs/guides">Guides</Link> — same zone (soft
            navigation)
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "24px" }}>
        <h2>Cross-zone links</h2>
        <ul style={{ lineHeight: "2" }}>
          <li>
            <Link href="/">Home</Link> — web zone (hard navigation)
          </li>
          <li>
            <Link href="/about">About</Link> — web zone (hard navigation)
          </li>
        </ul>
      </div>
    </div>
  );
}
