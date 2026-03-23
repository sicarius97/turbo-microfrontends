import type {
  MicrofrontendsConfig,
  ResolvedApplication,
} from "./types.js";

/**
 * Given a pathname, find the application that owns it using longest-prefix match.
 * Falls back to the default app (basePath "/") if no specific match is found.
 */
export function getApplicationForPath(
  config: MicrofrontendsConfig,
  pathname: string
): ResolvedApplication | null {
  let bestMatch: ResolvedApplication | null = null;
  let bestLength = 0;

  for (const [name, appConfig] of Object.entries(config.applications)) {
    const base = appConfig.basePath;

    // Check if path matches this app's basePath
    if (base === "/") {
      // Default app — only used as fallback (length 1)
      if (bestLength === 0) {
        bestMatch = { name, config: appConfig };
        bestLength = 1;
      }
    } else if (
      pathname === base ||
      pathname.startsWith(base + "/")
    ) {
      // More specific match wins
      if (base.length > bestLength) {
        bestMatch = { name, config: appConfig };
        bestLength = base.length;
      }
    }
  }

  return bestMatch;
}

/**
 * Find the config entry for a specific app by name.
 */
export function getApplicationByName(
  config: MicrofrontendsConfig,
  appName: string
): ResolvedApplication | null {
  const appConfig = config.applications[appName];
  if (!appConfig) return null;
  return { name: appName, config: appConfig };
}
