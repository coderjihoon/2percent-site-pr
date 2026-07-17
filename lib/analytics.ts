export const DIAGNOSIS_CTA_EVENT_NAME = "diagnosis_cta_click";

export function getDiagnosisCtaEventParams(placement: string) {
  return {
    booking_provider: "whattime",
    cta_placement: placement,
  } as const;
}
