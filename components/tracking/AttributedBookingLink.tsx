"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useState } from "react";
import {
  type AttributionStorage,
  buildAttributedBookingUrl,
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
      let storage: AttributionStorage | null = null;

      try {
        storage = window.localStorage;
      } catch {
        // 보관소 접근이 차단돼도 현재 광고 클릭값은 즉시 전달한다.
      }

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
