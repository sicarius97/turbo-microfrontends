/**
 * Configuration for a single microfrontend application.
 */
export interface ApplicationConfig {
  /** URL path prefix this app owns, e.g. "/docs". Use "/" for the default app. */
  basePath: string;
  /** Asset prefix to avoid static file conflicts between zones, e.g. "docs-static" */
  assetPrefix?: string;
  /** Development server settings */
  development?: {
    /** Local dev server URL, e.g. "http://localhost:3001" */
    url: string;
  };
}

/**
 * Root microfrontends configuration.
 */
export interface MicrofrontendsConfig {
  /** Map of application name to its configuration */
  applications: Record<string, ApplicationConfig>;
}

/**
 * Resolved application info for a given path.
 */
export interface ResolvedApplication {
  name: string;
  config: ApplicationConfig;
}
