"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useState } from "react";
import {
  ATTRIBUTION_STORAGE_KEY,
  buildAttributedBookingUrl,
  getAttributionFromSearchParams,
  hasAttribution,
  parseStoredAttribution,
  serializeAttribution,
} from "@/lib/attribution";
import { getBookingUrl } from "@/lib/site";

type AttributedBookingLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href"
> & {
  placement: string;
};

export default function AttributedBookingLink({
  placement,
  children,
  ...props
}: AttributedBookingLinkProps) {
  const fallbackHref = getBookingUrl(placement);
  const [href, setHref] = useState(fallbackHref);

  useEffect(() => {
    const updateHref = () => {
      try {
        const incoming = getAttributionFromSearchParams(
          new URL(window.location.href).searchParams,
        );
        let attribution = incoming;

        if (hasAttribution(incoming)) {
          window.localStorage.setItem(
            ATTRIBUTION_STORAGE_KEY,
            serializeAttribution(incoming),
          );
        } else {
          attribution = parseStoredAttribution(
            window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY),
          );

          if (!hasAttribution(attribution)) {
            window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
          }
        }

        setHref(
          buildAttributedBookingUrl(fallbackHref, placement, attribution),
        );
      } catch {
        setHref(fallbackHref);
      }
    };

    updateHref();
    window.addEventListener("popstate", updateHref);

    return () => {
      window.removeEventListener("popstate", updateHref);
    };
  }, [fallbackHref, placement]);

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
