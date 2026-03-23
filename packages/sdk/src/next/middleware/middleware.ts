import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import type { MicrofrontendsConfig } from "../../config/types.js";

const CLIENT_CONFIG_PATH = "/.well-known/microfrontends/config";

interface MicrofrontendsMiddlewareOptions {
  /** Override config instead of reading from env */
  config?: MicrofrontendsConfig;
}

/**
 * Middleware that serves the microfrontends client config at a well-known path.
 * Add this to your Next.js middleware to enable client-side zone resolution.
 */
export function microfrontendsMiddleware(
  request: NextRequest,
  options?: MicrofrontendsMiddlewareOptions
): NextResponse | null {
  const { pathname } = request.nextUrl;

  // Serve client config at well-known path
  if (pathname === CLIENT_CONFIG_PATH) {
    const config =
      options?.config ?? getConfigFromEnv();

    if (!config) {
      return new NextResponse(
        JSON.stringify({ error: "Microfrontends config not found" }),
        { status: 500, headers: { "content-type": "application/json" } }
      );
    }

    return new NextResponse(JSON.stringify(config), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "cache-control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  }

  // No middleware action needed for other paths
  return null;
}

function getConfigFromEnv(): MicrofrontendsConfig | null {
  try {
    const raw = process.env.NEXT_PUBLIC_MFE_CONFIG;
    if (!raw) return null;
    return JSON.parse(raw) as MicrofrontendsConfig;
  } catch {
    return null;
  }
}
