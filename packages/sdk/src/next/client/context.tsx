"use client";

import { createContext } from "react";

export interface PrefetchContextValue {
  /** Trigger a prefetch for the given href */
  prefetchHref: (href: string) => void;
}

export const PrefetchCrossZoneLinksContext =
  createContext<PrefetchContextValue>({
    prefetchHref: () => {},
  });
