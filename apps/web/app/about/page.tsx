import { Link } from "@turbo-microfrontends/sdk/next/client";

export default function About() {
  return (
    <div>
      <h1>About</h1>
      <p>
        This page is part of the <strong>web</strong> zone. Navigating here from
        the home page used <strong>soft navigation</strong> — no full page
        reload.
      </p>

      <div style={{ marginTop: "24px" }}>
        <Link href="/">← Back to Home</Link>
        {" · "}
        <Link href="/docs">Go to Docs →</Link>
      </div>
    </div>
  );
}
