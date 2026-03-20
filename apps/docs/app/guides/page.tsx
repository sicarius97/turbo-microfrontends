import { Link } from "@turbo-microfrontends/sdk/next/client";

export default function Guides() {
  return (
    <div>
      <h1>Guides</h1>
      <p>
        This page is part of the <strong>docs</strong> zone. Navigating here
        from the Docs home used <strong>soft navigation</strong>.
      </p>

      <div style={{ marginTop: "24px" }}>
        <h2>Getting Started</h2>
        <ol style={{ lineHeight: "2" }}>
          <li>
            Create a <code>microfrontends.json</code> config file defining your
            apps and their path prefixes
          </li>
          <li>
            Wrap each app&apos;s <code>next.config.ts</code> with{" "}
            <code>withMicrofrontends()</code>
          </li>
          <li>
            Use the <code>&lt;Link&gt;</code> component from the SDK for
            zone-aware navigation
          </li>
          <li>
            Set up a reverse proxy (nginx, Caddy, CloudFront) to route paths to
            the correct app
          </li>
        </ol>
      </div>

      <div style={{ marginTop: "24px" }}>
        <Link href="/docs">← Back to Docs</Link>
        {" · "}
        <Link href="/">Go to Home →</Link>
      </div>
    </div>
  );
}
