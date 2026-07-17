export const ATTRIBUTION_STORAGE_KEY = "2percent.meta-attribution.v1";
export const ATTRIBUTION_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

export const ATTRIBUTION_KEYS = [
  "fbclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_id",
  "utm_term",
  "utm_content",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AttributionValues = Partial<Record<AttributionKey, string>>;
export type AttributionStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export function getAvailableAttributionStorage(
  getStorage: () => AttributionStorage | null,
) {
  try {
    return getStorage();
  } catch {
    return null;
  }
}

const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/i;
const PHONE_PATTERN =
  /(?:^|[^\d])(?:\+?82[-.\s]?(?:10|2|[3-8]\d)[-.\s]?\d{3,4}[-.\s]?\d{4}|0(?:10|2|[3-8]\d)[-.\s]?\d{3,4}[-.\s]?\d{4})(?:$|[^\d])/;
const CONTROL_CHARACTER_PATTERN = /[\u0000-\u001f\u007f]/;

function sanitizeValue(key: AttributionKey, value: unknown) {
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  const maxLength = key === "fbclid" ? 500 : 200;

  if (
    !trimmed ||
    trimmed.length > maxLength ||
    CONTROL_CHARACTER_PATTERN.test(trimmed) ||
    (key !== "fbclid" &&
      (EMAIL_PATTERN.test(trimmed) || PHONE_PATTERN.test(trimmed)))
  ) {
    return null;
  }

  return trimmed;
}

export function getAttributionFromSearchParams(
  searchParams: URLSearchParams,
): AttributionValues {
  const attribution: AttributionValues = {};

  for (const key of ATTRIBUTION_KEYS) {
    const value = sanitizeValue(key, searchParams.get(key));
    if (value) attribution[key] = value;
  }

  return attribution;
}

export function serializeAttribution(
  attribution: AttributionValues,
  capturedAt = Date.now(),
) {
  return JSON.stringify({
    expiresAt: capturedAt + ATTRIBUTION_RETENTION_MS,
    values: attribution,
  });
}

export function parseStoredAttribution(
  rawValue: string | null,
  now = Date.now(),
) {
  if (!rawValue) return {};

  try {
    const stored = JSON.parse(rawValue) as {
      expiresAt?: unknown;
      values?: unknown;
    };

    if (
      typeof stored.expiresAt !== "number" ||
      stored.expiresAt <= now ||
      !stored.values ||
      typeof stored.values !== "object"
    ) {
      return {};
    }

    const parsed = stored.values as Record<string, unknown>;
    const attribution: AttributionValues = {};

    for (const key of ATTRIBUTION_KEYS) {
      const value = sanitizeValue(key, parsed[key]);
      if (value) attribution[key] = value;
    }

    return attribution;
  } catch {
    return {};
  }
}

export function hasAttribution(attribution: AttributionValues) {
  return ATTRIBUTION_KEYS.some((key) => Boolean(attribution[key]));
}

export function resolveAttribution(
  searchParams: URLSearchParams,
  storage: AttributionStorage | null,
  capturedAt = Date.now(),
) {
  const incoming = getAttributionFromSearchParams(searchParams);

  if (hasAttribution(incoming)) {
    try {
      if (!storage) return incoming;
      storage.setItem(
        ATTRIBUTION_STORAGE_KEY,
        serializeAttribution(incoming, capturedAt),
      );
    } catch {
      // 저장 실패는 현재 광고 클릭값의 즉시 전달을 막지 않는다.
    }

    return incoming;
  }

  if (!storage) return {};

  try {
    const stored = parseStoredAttribution(
      storage.getItem(ATTRIBUTION_STORAGE_KEY),
      capturedAt,
    );

    if (!hasAttribution(stored)) {
      storage.removeItem(ATTRIBUTION_STORAGE_KEY);
    }

    return stored;
  } catch {
    return {};
  }
}

export function buildAttributedBookingUrl(
  baseUrl: string,
  placement: string,
  attribution: AttributionValues,
) {
  const url = new URL(baseUrl);
  url.searchParams.set("cta_placement", placement);

  if (hasAttribution(attribution)) {
    for (const key of ATTRIBUTION_KEYS) {
      url.searchParams.delete(key);
    }

    for (const key of ATTRIBUTION_KEYS) {
      const value = attribution[key];
      if (value) url.searchParams.set(key, value);
    }
  }

  return url.toString();
}
