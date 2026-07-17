"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useState } from "react";
import {
  buildAttributedBookingUrl,
  getAvailableAttributionStorage,
  resolveAttribution,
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
      const storage = getAvailableAttributionStorage(
        () => window.localStorage,
      );

      const attribution = resolveAttribution(
        new URL(window.location.href).searchParams,
        storage,
      );

      try {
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
