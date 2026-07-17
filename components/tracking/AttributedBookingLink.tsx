"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import {
  DIAGNOSIS_CTA_EVENT_NAME,
  getDiagnosisCtaEventParams,
} from "@/lib/analytics";
import type { DiagnosisCtaPlacement } from "@/lib/analytics";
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
  placement: DiagnosisCtaPlacement;
};

export default function AttributedBookingLink({
  placement,
  children,
  onClick,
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

  const handleClick: NonNullable<
    ComponentPropsWithoutRef<"a">["onClick"]
  > = (event) => {
    onClick?.(event);

    if (event.defaultPrevented) return;

    sendGAEvent(
      "event",
      DIAGNOSIS_CTA_EVENT_NAME,
      getDiagnosisCtaEventParams(placement),
    );
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
