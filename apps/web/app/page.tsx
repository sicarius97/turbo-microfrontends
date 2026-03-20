import { Link } from "@turbo-microfrontends/sdk/next/client";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Turbo Microfrontends</h1>
      <p>
        This is the <strong>web</strong> application — the default zone serving
        all paths not handled by other microfrontends.
      </p>

      <div style={{ marginTop: "24px" }}>
        <h2>Navigation Demo</h2>
        <ul style={{ lineHeight: "2" }}>
          <li>
            <Link href="/about">About page</Link> — same zone (soft navigation
            via Next.js)
          </li>
          <li>
            <Link href="/docs">Documentation</Link> — different zone (optimized
            hard navigation)
          </li>
          <li>
            <Link href="/docs/guides">Docs: Guides</Link> — different zone,
            nested path
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "24px", padding: "16px", background: "#f5f5f5", borderRadius: "8px" }}>
        <h3>How it works</h3>
        <p>
          Each microfrontend is a separate Next.js application. The{" "}
          <code>&lt;Link&gt;</code> component from{" "}
          <code>@turbo-microfrontends/sdk</code> automatically detects whether a
          link points to the same zone (soft nav) or a different zone (hard nav
          with prefetching).
        </p>
      </div>
    </div>
  );
}
