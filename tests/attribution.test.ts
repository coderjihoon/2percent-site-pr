import assert from "node:assert/strict";
import test from "node:test";
import {
  DIAGNOSIS_CTA_EVENT_NAME,
  DIAGNOSIS_CTA_PLACEMENTS,
  getDiagnosisCtaEventParams,
} from "../lib/analytics";
import {
  buildAttributedBookingUrl,
  getAvailableAttributionStorage,
  getAttributionFromSearchParams,
  parseStoredAttribution,
  resolveAttribution,
  serializeAttribution,
} from "../lib/attribution";

const BASE_URL =
  "https://whattime.co.kr/2percent-bsbrander/meeting?time_zone=Asia%2FSeoul&utm_source=2percent_home&utm_medium=website&utm_content=hero&cta_placement=hero";

test("허용된 광고 유입값만 읽는다", () => {
  const params = new URLSearchParams({
    fbclid: "fb-click-id",
    utm_source: "meta",
    utm_medium: "paid_social",
    utm_campaign: "qna_feed",
    utm_id: "campaign-01",
    utm_term: "broad",
    utm_content: "qna_card_01",
    email: "customer@example.com",
    arbitrary: "blocked",
  });

  assert.deepEqual(getAttributionFromSearchParams(params), {
    fbclid: "fb-click-id",
    utm_source: "meta",
    utm_medium: "paid_social",
    utm_campaign: "qna_feed",
    utm_id: "campaign-01",
    utm_term: "broad",
    utm_content: "qna_card_01",
  });
});

test("이메일·전화번호·지나치게 긴 값은 제외한다", () => {
  const params = new URLSearchParams({
    fbclid: "TEST_FBCLID_20260717",
    utm_source: "lead_customer@example.com_source",
    utm_term: "audience_010-2840-1608_test",
    utm_campaign: "x".repeat(201),
    utm_content: "safe-creative",
  });

  assert.deepEqual(getAttributionFromSearchParams(params), {
    fbclid: "TEST_FBCLID_20260717",
    utm_content: "safe-creative",
  });
});

test("전화번호는 제외하되 날짜가 포함된 정상 광고값은 유지한다", () => {
  const params = new URLSearchParams({
    utm_campaign: "qna_20260717",
    utm_id: "campaign_20260717_01",
    utm_term: "+82-10-2840-1608",
    utm_content: "cta_recheck_20260717",
  });

  assert.deepEqual(getAttributionFromSearchParams(params), {
    utm_campaign: "qna_20260717",
    utm_id: "campaign_20260717_01",
    utm_content: "cta_recheck_20260717",
  });
});

test("광고 UTM을 보존하고 버튼 위치를 별도 값으로 둔다", () => {
  const result = new URL(
    buildAttributedBookingUrl(BASE_URL, "diagnosis", {
      fbclid: "fb-click-id",
      utm_source: "meta",
      utm_medium: "paid_social",
      utm_campaign: "recruitment_feed",
      utm_term: "business_owner",
      utm_content: "recruitment_card_02",
    }),
  );

  assert.equal(result.searchParams.get("fbclid"), "fb-click-id");
  assert.equal(result.searchParams.get("utm_source"), "meta");
  assert.equal(result.searchParams.get("utm_medium"), "paid_social");
  assert.equal(result.searchParams.get("utm_campaign"), "recruitment_feed");
  assert.equal(result.searchParams.get("utm_term"), "business_owner");
  assert.equal(result.searchParams.get("utm_content"), "recruitment_card_02");
  assert.equal(result.searchParams.get("cta_placement"), "diagnosis");
  assert.equal(result.searchParams.get("time_zone"), "Asia/Seoul");
});

test("진단 CTA는 위치와 무관하게 같은 GA 사건명을 쓴다", () => {
  assert.equal(DIAGNOSIS_CTA_EVENT_NAME, "diagnosis_cta_click");
  assert.deepEqual(DIAGNOSIS_CTA_PLACEMENTS, [
    "header",
    "mobile_menu",
    "hero",
    "diagnosis",
    "final",
  ]);

  for (const placement of DIAGNOSIS_CTA_PLACEMENTS) {
    assert.deepEqual(getDiagnosisCtaEventParams(placement), {
      booking_provider: "whattime",
      cta_placement: placement,
    });
  }
});

test("광고 유입값이 없으면 홈페이지 기본 구분값을 유지한다", () => {
  const result = new URL(buildAttributedBookingUrl(BASE_URL, "hero", {}));

  assert.equal(result.searchParams.get("utm_source"), "2percent_home");
  assert.equal(result.searchParams.get("utm_medium"), "website");
  assert.equal(result.searchParams.get("utm_content"), "hero");
  assert.equal(result.searchParams.get("cta_placement"), "hero");
});

test("저장된 값도 같은 허용·개인정보 규칙으로 다시 검사한다", () => {
  const capturedAt = 1_000;
  assert.deepEqual(
    parseStoredAttribution(
      serializeAttribution(
        {
          fbclid: "stored-click-id",
          utm_source: "meta",
          utm_term: "customer@example.com",
        },
        capturedAt,
      ),
      capturedAt + 1,
    ),
    { fbclid: "stored-click-id", utm_source: "meta" },
  );
  assert.deepEqual(parseStoredAttribution("not-json", capturedAt + 1), {});
});

test("광고 유입값은 7일 뒤 만료된다", () => {
  const capturedAt = 1_000;
  const stored = serializeAttribution({ fbclid: "stored-click-id" }, capturedAt);

  assert.deepEqual(parseStoredAttribution(stored, capturedAt + 1), {
    fbclid: "stored-click-id",
  });
  assert.deepEqual(
    parseStoredAttribution(stored, capturedAt + 7 * 24 * 60 * 60 * 1000),
    {},
  );
});

test("저장소 쓰기가 실패해도 현재 광고 클릭값은 유지한다", () => {
  const blockedStorage = {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
    removeItem() {
      throw new Error("blocked");
    },
  };
  const params = new URLSearchParams({
    fbclid: "current-click-id",
    utm_source: "facebook",
    utm_content: "qna_card_01",
  });

  assert.deepEqual(resolveAttribution(params, blockedStorage, 1_000), {
    fbclid: "current-click-id",
    utm_source: "facebook",
    utm_content: "qna_card_01",
  });
  assert.deepEqual(resolveAttribution(params, null, 1_000), {
    fbclid: "current-click-id",
    utm_source: "facebook",
    utm_content: "qna_card_01",
  });
});

test("저장소 자체 접근이 차단돼도 현재 광고 클릭값은 유지한다", () => {
  const storage = getAvailableAttributionStorage(() => {
    throw new Error("blocked getter");
  });
  const params = new URLSearchParams({
    fbclid: "current-click-id",
    utm_source: "facebook",
  });

  assert.equal(storage, null);
  assert.deepEqual(resolveAttribution(params, storage, 1_000), {
    fbclid: "current-click-id",
    utm_source: "facebook",
  });
});

test("저장소 읽기가 실패하면 광고 유입값이 없는 방문으로 처리한다", () => {
  const unreadableStorage = {
    getItem() {
      throw new Error("blocked read");
    },
    setItem() {},
    removeItem() {},
  };

  assert.deepEqual(
    resolveAttribution(new URLSearchParams(), unreadableStorage, 1_000),
    {},
  );
});

test("정상 저장된 광고 유입값은 재방문 때 다시 읽는다", () => {
  const values = new Map<string, string>();
  const memoryStorage = {
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
    removeItem(key: string) {
      values.delete(key);
    },
  };
  const firstVisit = new URLSearchParams({
    fbclid: "stored-click-id",
    utm_campaign: "qna_feed",
    utm_content: "qna_card_01",
  });

  assert.deepEqual(resolveAttribution(firstVisit, memoryStorage, 1_000), {
    fbclid: "stored-click-id",
    utm_campaign: "qna_feed",
    utm_content: "qna_card_01",
  });
  assert.deepEqual(
    resolveAttribution(new URLSearchParams(), memoryStorage, 1_001),
    {
      fbclid: "stored-click-id",
      utm_campaign: "qna_feed",
      utm_content: "qna_card_01",
    },
  );
});
