"use client";

import { useMemo } from "react";
import type { MicrofrontendsConfig, ResolvedApplication } from "../../config/types.js";
import { getApplicationForPath } from "../../config/resolve.js";

interface MfeConfigResult {
  config: MicrofrontendsConfig | null;
  currentApp: string | null;
  getAppForPath: (pathname: string) => ResolvedApplication | null;
}

/**
 * Hook to access the microfrontends configuration on the client side.
 * Reads from NEXT_PUBLIC_MFE_CONFIG and NEXT_PUBLIC_MFE_CURRENT_APP env vars
 * injected by withMicrofrontends().
 */
export function useMfeConfig(): MfeConfigResult {
  return useMemo(() => {
    const rawConfig = process.env.NEXT_PUBLIC_MFE_CONFIG;
    const currentApp = process.env.NEXT_PUBLIC_MFE_CURRENT_APP ?? null;

    if (!rawConfig) {
      return {
        config: null,
        currentApp,
        getAppForPath: () => null,
      };
    }

    let config: MicrofrontendsConfig;
    try {
      config = JSON.parse(rawConfig) as MicrofrontendsConfig;
    } catch {
      return {
        config: null,
        currentApp,
        getAppForPath: () => null,
      };
    }

    return {
      config,
      currentApp,
      getAppForPath: (pathname: string) =>
        getApplicationForPath(config, pathname),
    };
  }, []);
}
