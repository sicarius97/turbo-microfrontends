"use client";

import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useContext } from "react";
import { useMfeConfig } from "./use-mfe-config.js";
import { PrefetchCrossZoneLinksContext } from "./context.js";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  prefetch?: boolean;
}

/**
 * Zone-aware Link component for microfrontend architectures.
 *
 * - Same zone: renders Next.js <Link> for soft navigation
 * - Different zone: renders <a> tag for hard navigation with prefetch on hover
 */
export function Link({ children, href, prefetch, ...props }: LinkProps) {
  const { currentApp, getAppForPath } = useMfeConfig();
  const { prefetchHref } = useContext(PrefetchCrossZoneLinksContext);

  // Only resolve zone for relative paths
  const isRelative = href.startsWith("/");
  const targetApp = isRelative ? getAppForPath(href) : null;
  const isDifferentZone =
    isRelative && targetApp !== null && targetApp.name !== currentApp;

  if (isDifferentZone) {
    // Cross-zone: use <a> for hard navigation with prefetch optimization
    const onHoverPrefetch = () => {
      if (prefetch !== false) {
        prefetchHref(href);
      }
    };

    return (
      <a
        href={href}
        data-zone={targetApp.name}
        onMouseOver={onHoverPrefetch}
        onFocus={onHoverPrefetch}
        {...props}
      >
        {children}
      </a>
    );
  }

  // Same zone: use Next.js Link for soft navigation
  return (
    <NextLink href={href} prefetch={prefetch} {...props}>
      {children}
    </NextLink>
  );
}
