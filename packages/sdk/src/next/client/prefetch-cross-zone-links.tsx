"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PrefetchCrossZoneLinksContext } from "./context.js";

type Eagerness = "immediate" | "moderate" | "conservative";

interface PrefetchCrossZoneLinksProps {
  children: ReactNode;
  /**
   * How eagerly to prerender cross-zone links.
   * - "immediate": prerender as soon as visible
   * - "moderate": prerender on hover (default)
   * - "conservative": only prerender on click
   */
  eagerness?: Eagerness;
}

/**
 * Provides cross-zone link prefetching using the Speculation Rules API.
 * Wrap your app layout with this component to enable prefetching of
 * cross-zone navigation targets.
 *
 * Falls back to <link rel="prefetch"> for browsers without Speculation Rules support.
 */
export function PrefetchCrossZoneLinks({
  children,
  eagerness = "moderate",
}: PrefetchCrossZoneLinksProps) {
  const prefetchedUrls = useRef(new Set<string>());
  const [speculationRules, setSpeculationRules] = useState<string>("");
  const supportsSpeculationRules = useRef(false);

  useEffect(() => {
    supportsSpeculationRules.current =
      HTMLScriptElement.supports?.("speculationrules") ?? false;
  }, []);

  // Update speculation rules when cross-zone links are observed
  const updateSpeculationRules = useCallback(
    (urls: string[]) => {
      if (!supportsSpeculationRules.current || urls.length === 0) return;

      const rules = {
        prefetch: [
          {
            urls,
            eagerness,
          },
        ],
        prerender: [
          {
            urls,
            eagerness,
          },
        ],
      };

      setSpeculationRules(JSON.stringify(rules));
    },
    [eagerness]
  );

  // Observe cross-zone links appearing in the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const newUrls: string[] = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const anchor = entry.target as HTMLAnchorElement;
          const href = anchor.getAttribute("href");
          if (href && !prefetchedUrls.current.has(href)) {
            prefetchedUrls.current.add(href);
            newUrls.push(href);
          }
        }
        if (newUrls.length > 0) {
          updateSpeculationRules([...prefetchedUrls.current]);
        }
      },
      { rootMargin: "200px" }
    );

    // Observe all cross-zone links (those with data-zone that aren't "same")
    const links = document.querySelectorAll("a[data-zone]");
    links.forEach((link) => {
      const zone = link.getAttribute("data-zone");
      if (zone && zone !== "same") {
        observer.observe(link);
      }
    });

    // Watch for new links added to the DOM
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            const newLinks = node.querySelectorAll
              ? node.querySelectorAll("a[data-zone]")
              : [];
            newLinks.forEach((link) => {
              const zone = link.getAttribute("data-zone");
              if (zone && zone !== "same") {
                observer.observe(link);
              }
            });
            // Also check the node itself
            if (
              node.tagName === "A" &&
              node.hasAttribute("data-zone") &&
              node.getAttribute("data-zone") !== "same"
            ) {
              observer.observe(node);
            }
          }
        }
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [updateSpeculationRules]);

  const prefetchHref = useCallback((href: string) => {
    if (prefetchedUrls.current.has(href)) return;
    prefetchedUrls.current.add(href);

    if (supportsSpeculationRules.current) {
      updateSpeculationRules([...prefetchedUrls.current]);
    } else {
      // Fallback: inject <link rel="prefetch">
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = href;
      document.head.appendChild(link);
    }
  }, [updateSpeculationRules]);

  const contextValue = useMemo(
    () => ({ prefetchHref }),
    [prefetchHref]
  );

  return (
    <PrefetchCrossZoneLinksContext.Provider value={contextValue}>
      {children}
      {speculationRules && (
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: speculationRules }}
        />
      )}
    </PrefetchCrossZoneLinksContext.Provider>
  );
}
