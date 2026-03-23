import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseConfig } from "../../config/load-config.js";
import type { MicrofrontendsConfig } from "../../config/types.js";

interface WithMicrofrontendsOptions {
  /** Name of the current application (must match a key in microfrontends.json) */
  appName: string;
  /** Path to microfrontends.json. Defaults to ./microfrontends.json */
  configPath?: string;
  /** Enable debug logging */
  debug?: boolean;
}

/**
 * Wraps a Next.js config to enable microfrontend support.
 *
 * - Sets assetPrefix for the current app
 * - Configures rewrites for other zones' asset paths
 * - Injects NEXT_PUBLIC env vars for the client-side config
 */
export function withMicrofrontends(
  nextConfig: Record<string, unknown>,
  options: WithMicrofrontendsOptions
): Record<string, unknown> {
  const configPath = resolve(
    process.cwd(),
    options.configPath ?? "microfrontends.json"
  );

  let mfeConfig: MicrofrontendsConfig;
  try {
    const raw = JSON.parse(readFileSync(configPath, "utf-8"));
    mfeConfig = parseConfig(raw);
  } catch (err) {
    console.error(
      `[microfrontends] Failed to load config from ${configPath}:`,
      err
    );
    return nextConfig;
  }

  const currentApp = mfeConfig.applications[options.appName];
  if (!currentApp) {
    throw new Error(
      `[microfrontends] Application "${options.appName}" not found in config. ` +
        `Available: ${Object.keys(mfeConfig.applications).join(", ")}`
    );
  }

  if (options.debug) {
    console.log(
      `[microfrontends] Configuring "${options.appName}" with basePath "${currentApp.basePath}"`
    );
  }

  // Build the enhanced config
  const enhanced: Record<string, unknown> = { ...nextConfig };

  // Set assetPrefix if specified
  if (currentApp.assetPrefix) {
    enhanced.assetPrefix = `/${currentApp.assetPrefix}`;
    if (options.debug) {
      console.log(
        `[microfrontends] Set assetPrefix to "/${currentApp.assetPrefix}"`
      );
    }
  }

  // Set basePath if not the default app
  if (currentApp.basePath !== "/") {
    enhanced.basePath = currentApp.basePath;
    if (options.debug) {
      console.log(
        `[microfrontends] Set basePath to "${currentApp.basePath}"`
      );
    }
  }

  // Inject env vars for client-side config
  const existingEnv =
    (nextConfig.env as Record<string, string> | undefined) ?? {};
  enhanced.env = {
    ...existingEnv,
    NEXT_PUBLIC_MFE_CONFIG: JSON.stringify(mfeConfig),
    NEXT_PUBLIC_MFE_CURRENT_APP: options.appName,
  };

  // Configure serverActions allowedOrigins
  const existingExperimental =
    (nextConfig.experimental as Record<string, unknown> | undefined) ?? {};
  const existingServerActions =
    (existingExperimental.serverActions as Record<string, unknown> | undefined) ?? {};
  const existingOrigins =
    (existingServerActions.allowedOrigins as string[] | undefined) ?? [];

  enhanced.experimental = {
    ...existingExperimental,
    serverActions: {
      ...existingServerActions,
      allowedOrigins: [...existingOrigins, "localhost", "localhost:80"],
    },
  };

  // Add rewrites for other zones' asset prefixes (for local dev proxy bypass)
  const existingRewrites = nextConfig.rewrites as
    | (() => Promise<unknown>)
    | undefined;

  enhanced.rewrites = async () => {
    const existingResult = existingRewrites ? await existingRewrites() : [];
    const beforeFiles: Array<{ source: string; destination: string }> = [];

    for (const [name, app] of Object.entries(mfeConfig.applications)) {
      if (name === options.appName) continue;
      if (!app.assetPrefix) continue;
      if (!app.development?.url) continue;

      // Rewrite other zones' asset requests to their dev servers
      beforeFiles.push({
        source: `/${app.assetPrefix}/_next/:path*`,
        destination: `${app.development.url}/${app.assetPrefix}/_next/:path*`,
      });
    }

    if (Array.isArray(existingResult)) {
      return [...beforeFiles, ...existingResult];
    }

    const result = existingResult as Record<string, unknown>;
    return {
      ...result,
      beforeFiles: [
        ...beforeFiles,
        ...((result.beforeFiles as unknown[]) ?? []),
      ],
    };
  };

  return enhanced;
}
