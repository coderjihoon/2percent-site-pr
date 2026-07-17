export const DIAGNOSIS_CTA_PLACEMENTS = [
  "header",
  "mobile_menu",
  "hero",
  "diagnosis",
  "final",
] as const;

export type DiagnosisCtaPlacement =
  (typeof DIAGNOSIS_CTA_PLACEMENTS)[number];

export const DIAGNOSIS_CTA_EVENT_NAME = "diagnosis_cta_click";

export function getDiagnosisCtaEventParams(placement: DiagnosisCtaPlacement) {
  return {
    booking_provider: "whattime",
    cta_placement: placement,
  } as const;
}
