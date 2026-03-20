import type { MicrofrontendsConfig } from "./types.js";

/**
 * Parse and validate a microfrontends config object.
 */
export function parseConfig(raw: unknown): MicrofrontendsConfig {
  if (!raw || typeof raw !== "object") {
    throw new Error(
      "Invalid microfrontends config: expected an object"
    );
  }

  const obj = raw as Record<string, unknown>;

  if (!obj.applications || typeof obj.applications !== "object") {
    throw new Error(
      'Invalid microfrontends config: missing "applications" object'
    );
  }

  const applications = obj.applications as Record<string, unknown>;
  const config: MicrofrontendsConfig = { applications: {} };

  for (const [name, value] of Object.entries(applications)) {
    if (!value || typeof value !== "object") {
      throw new Error(
        `Invalid microfrontends config: application "${name}" must be an object`
      );
    }

    const app = value as Record<string, unknown>;

    if (typeof app.basePath !== "string") {
      throw new Error(
        `Invalid microfrontends config: application "${name}" must have a "basePath" string`
      );
    }

    config.applications[name] = {
      basePath: app.basePath,
      assetPrefix:
        typeof app.assetPrefix === "string" ? app.assetPrefix : undefined,
      development:
        app.development && typeof app.development === "object"
          ? {
              url: (app.development as Record<string, unknown>).url as string,
            }
          : undefined,
    };
  }

  // Validate at least one default app exists
  const hasDefault = Object.values(config.applications).some(
    (a) => a.basePath === "/"
  );
  if (!hasDefault) {
    throw new Error(
      'Invalid microfrontends config: must have at least one application with basePath "/"'
    );
  }

  return config;
}
