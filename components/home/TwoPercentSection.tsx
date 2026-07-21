import CaseCarousel, {
  type MarketingCase,
} from "@/components/home/CaseCarousel";
import HeroBackground from "@/components/home/HeroBackground";
import Image from "next/image";
import { getAllPortfolios } from "@/lib/portfolios";
import type { Portfolio } from "@/types/portfolio";

type TwoPercentSectionProps = {
  /** 예약 페이지 주소. 전달하지 않으면 CTA는 준비 중 상태로 표시됩니다. */
  ctaHref?: string;
};

function findPortfolio(
  portfolios: Portfolio[],
  keywords: readonly string[],
) {
  return portfolios.find((portfolio) => {
    const searchable = [portfolio.title, portfolio.client, portfolio.slug]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return keywords.some((keyword) => searchable.includes(keyword));
  });
}

function getCaseImages(portfolio: Portfolio | undefined, fallbackAlt: string) {
  if (!portfolio) return [];

  return [portfolio.coverImage, ...portfolio.gallery, portfolio.thumbnail]
    .filter(
      (image, index, images) =>
        images.findIndex((candidate) => candidate.src === image.src) === index,
    )
    .slice(0, 3)
    .map((image) => ({
      src: image.src,
      alt: image.alt ?? fallbackAlt,
      width: image.width,
      height: image.height,
    }));
}

const serviceSteps = [
  {
    number: "01",
    title: "30분 진단 상담",
    condition: "무료 · 대표 직접",
    body: "광고 → 신청 → 상담 → 결제 흐름에서 새는 지점을 확인합니다.",
  },
  {
    number: "02",
    title: "14일 실행",
    condition: "",
    body: "끊어진 흐름을 한 표로 연결하고, 매일 아침 판단표와 저녁 진행 로그로 실행을 쌓습니다.",
  },
  {
    number: "03",
    title: "지속 운영",
    condition: "실행 결과를 보고 협의",
    body: "14일 이후에도 빈자리를 채우는 일을 이어서 맡기고 싶을 때 함께합니다.",
  },
] as const;

const faqs = [
  {
    question: "Class Full 서비스는 어떤 사업에 적합한가요?",
    answer:
      "전자책, 컨설팅, 강의 서비스는 자신 있지만 고객의 선택과 매출이 기대만큼 따라오지 않고, 무엇부터 바꿔야 할지 선명하지 않은 대표님께 적합합니다. 팔로워 증가나 단기 광고 집행만 원하는 경우에는 맞지 않을 수 있습니다.",
  },
  {
    question: "예약 전에 무엇을 준비해야 하나요?",
    answer:
      "별도 제안서나 사전 설문은 필요하지 않습니다. 예약 시 업체명과 전화번호만 남겨주세요. 이퍼센트가 공개된 사업 정보와 현재 마케팅을 먼저 살펴보고 만납니다.",
  },
  {
    question: "진단 비용이 있나요?",
    answer: "마케팅 진단은 비용 없이 진행됩니다.",
  },
  {
    question: "진단 후에는 무엇을 받나요?",
    answer:
      "진단을 완료한 모든 사업자에게 진단 종료 후 24시간 안에 선택과 매출을 막는 핵심 문제 하나를 정리한 진단 노트와, 이를 해결할 3개월 목표·실행 방향·우선순위를 담은 제안서를 전달합니다.",
  },
  {
    question: "제안서를 받으면 계약해야 하나요?",
    answer:
      "아닙니다. 진단과 제안서를 확인한 뒤 협업 여부는 자유롭게 결정할 수 있습니다.",
  },
] as const;

function DiagnosisCta({
  ctaHref,
  compactLabel = false,
  className = "",
}: TwoPercentSectionProps & { compactLabel?: boolean; className?: string }) {
  const classes =
    `inline-flex min-h-12 items-center justify-between gap-4 border border-accent px-5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:px-6 ${className}`;
  const label = compactLabel ? "마케팅 진단받기(30분)" : "마케팅 진단받기 (30분)";

  if (!ctaHref) {
    return (
      <span
        aria-disabled="true"
        className={`${classes} cursor-not-allowed bg-accent/60 text-foreground/75`}
        title="예약 링크 준비 중"
      >
        {label}
        <span aria-hidden="true">↗</span>
      </span>
    );
  }

  return (
    <a
      href={ctaHref}
      className={`${classes} bg-accent text-foreground hover:bg-accent-hover`}
    >
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

/**
 * Class Full을 소개하는 독립 랜딩 섹션입니다.
 * Tailwind CSS와 기본 HTML만 사용하므로 다른 Next.js 프로젝트로 쉽게 옮길 수 있습니다.
 */
export default async function TwoPercentSection({
  ctaHref,
}: TwoPercentSectionProps) {
  const portfolios = await getAllPortfolios();
  const knockknock = findPortfolio(portfolios, ["노크노크", "knock"]);
  const gongwon = findPortfolio(portfolios, ["공원갈비", "gongwon"]);
  const worksy = findPortfolio(portfolios, ["웍시", "worksy"]);
  const cases: MarketingCase[] = [
    {
      id: "knockknock",
      index: "01 / 03",
      label: "직접 운영 사례",
      name: "노크노크",
      mediaLabel: "Knockknock / project image",
      images: getCaseImages(knockknock, "노크노크 프로젝트 이미지"),
      headline: "2년 직접 운영,\n누적 매출 5억",
      accent: "참여 멤버 1,000명+ · 한 기수 200명+ · 추천지수 96%",
      paragraphs: [
        {
          body: "책과 질문을 중심으로 한 독서 경험을 고객이 높은 비용을 내고 계속 참여하고 싶은 브랜드로 만들며, 발견부터 선택·참여·재구매까지의 전 과정을 직접 운영했습니다.",
        },
      ],
      href: knockknock ? `/${knockknock.slug}` : undefined,
      linkLabel: "노크노크 보기",
    },
    {
      id: "gongwon-galbi",
      index: "02 / 03",
      label: "검증된 성과 사례",
      name: "공원갈비",
      mediaLabel: "Gongwon galbi / project image",
      images: getCaseImages(gongwon, "공원갈비 프로젝트 이미지"),
      headline: "방문당 광고비 90원, 한 달 만에 전화 문의\n125% 증가.",
      highlights: [
        "네이버 플레이스 방문당 광고비 90원 (업계 평균 500~800원)",
        "플레이스 유입 29% 증가",
        "전화 문의 125% 증가",
        "릴스 12만 회 노출",
      ],
      paragraphs: [
        { title: "출발점", body: "고기의 맛과 품질에 대한 만족도는 높았지만, 복잡한 메뉴판과 어수선한 플레이스 사진 때문에 방문과 주문을 결정할 이유가 직관적으로 보이지 않았습니다." },
        { title: "진단", body: "유입만 늘리는 것으로는 부족했습니다. 고객을 플레이스로 데려오는 광고와, 방문·주문 직전에 보는 메뉴판·대표 사진을 함께 바꿔야 했습니다." },
        { title: "실행", body: "네이버 플레이스 유입 광고를 세팅하고, 메뉴판을 전면 재설계했으며, 플레이스 대표 사진과 릴스 콘텐츠를 개선했습니다." },
        { title: "검증", body: "9일간 광고비 24만 원으로 플레이스 방문 1,903회를 만들었습니다. 마케팅 직후 플레이스 유입은 29%, 한 달 만에 전화 문의는 125% 증가했고, 릴스는 12만 회 노출되었습니다." },
      ],
      href: gongwon ? `/${gongwon.slug}` : undefined,
      linkLabel: "공원갈비 사례 보기",
    },
    {
      id: "worksy",
      index: "03 / 03",
      label: "개선 사례 · 현재 실행·검증 중",
      name: "웍시",
      mediaLabel: "Worksy / project image",
      images: getCaseImages(worksy, "웍시 프로젝트 이미지"),
      headline: "저소음 키보드를\n‘뮤트톤 키보드’로\n재정의했습니다.",
      paragraphs: [
        { title: "출발점", body: "저소음·디자인·타건감 등 장점은 많았지만, 기존 키보드와 구분되는 선택 이유가 선명하지 않았습니다." },
        { title: "진단", body: "광고 CTR 4~5%로 클릭과 유입은 정상 범위였지만 구매 전환이 병목이었습니다. 20·30대 여성 직장인에게는 스펙의 나열보다 책상 위에 두고 싶은 미감과 일하는 시간의 분위기가 더 중요하다고 판단했습니다." },
        { title: "변화", body: "색감·소리·공간을 하나로 묶는 ‘뮤트톤 키보드’로 포지셔닝하고, 상세페이지와 콘텐츠의 메시지를 같은 방향으로 재설계했습니다." },
      ],
      href: worksy ? `/${worksy.slug}` : undefined,
      linkLabel: "웍시 사례 보기",
    },
  ];

  return (
    <section
      id="classfull"
      className="overflow-hidden bg-background text-foreground"
      aria-labelledby="classfull-title"
    >
      <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden md:min-h-[calc(100svh-5rem)]">
        <HeroBackground />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col items-start justify-center px-6 py-20 text-left md:min-h-[calc(100svh-5rem)] md:px-10">
          <p className="hero-fade-up border border-foreground/30 bg-background/35 px-4 py-2 text-xs font-medium text-foreground/85 backdrop-blur-sm md:text-sm">
            Class Full · 지식 창업자를 위한 모객 파트너
          </p>
          <h1
            id="classfull-title"
            className="hero-fade-up hero-fade-up-delay-1 mt-7 max-w-[1100px] text-balance text-[clamp(2.5rem,4.5vw,5rem)] font-medium leading-[1.02] tracking-tight"
          >
            분명 내가 더 잘 가르치는데,
            <br />
            왜 저 사람 클래스는 늘 마감일까
          </h1>
          <p className="hero-fade-up hero-fade-up-delay-1 mt-8 max-w-[690px] text-[0.9375rem] leading-8 text-foreground/80 md:text-[1.0625rem]">
            실력의 차이가 아닙니다. ‘파는 일’을 맡은 사람이 있느냐의
            차이입니다.
            <br />
            가르치는 일은 대표님이 하시고, 클래스의 빈자리를 채우는 일은
            저희가 맡습니다.
          </p>
          <div className="hero-fade-up hero-fade-up-delay-1 mt-8 flex flex-col items-start">
            <DiagnosisCta ctaHref={ctaHref} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <section className="grid gap-12 border-t border-border bg-surface py-24 md:py-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              THE PROBLEM
            </p>
          </div>
          <div className="lg:col-span-8">
            <h3 className="max-w-4xl text-balance text-[clamp(2rem,4.1vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.045em]">
              잘 가르치는 것과
              <br />
              잘 팔리는 것은, 다른 문제입니다
            </h3>
            <div className="mt-10 max-w-2xl space-y-7 text-[1rem] leading-8 text-foreground-muted md:text-[1.125rem] md:leading-9">
              <p>
                커리큘럼을 다듬고, 인스타에 올리고, 무료 특강까지 열어봤습니다.
                그런데도 유료 결제가 늘지 않는다면 — 실력 탓이 아닙니다.
              </p>
              <p>
                회사라면 만드는 사람과 파는 사람이 따로 있지만, 1인 지식사업은
                대표님 혼자 둘 다 해내야 하니까요. 부족했던 건 마케팅 공부가
                아니라, ‘파는 일’을 전담하는 사람이었습니다.
              </p>
              <p className="font-medium text-foreground">
                안 팔리는 클래스는 없습니다 — 아직, 빈자리를 채울 사람이
                없었을 뿐입니다.
              </p>
            </div>
          </div>
        </section>

      </div>

      <section className="border-b border-border py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            03. Experience &amp; cases
          </p>
          <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.72fr)] lg:gap-x-24 lg:gap-y-8">
            <h2 className="text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
              직접 팔아본 경험에서,
              <br />
              선택이 매출이 되는 과정을
              <br />
              배웠습니다.
            </h2>
            <p className="max-w-2xl text-[0.9375rem] leading-8 text-foreground-muted md:text-[1.0625rem] md:leading-9 lg:col-start-1">
              이퍼센트는 조언만 해온 팀이 아닙니다. 노크노크를 2년간 직접 운영해 누적 매출 5억+를 만들었고, 이 경험을 만든 대표가 모든 마케팅 진단을 직접 진행합니다.
            </p>
          </div>
        </div>
        <div className="mt-14 md:mt-20">
          <CaseCarousel cases={cases} />
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">

        <section className="border-t border-border bg-surface py-24 md:py-32">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                HOW IT STARTS
              </p>
              <h3 className="mt-8 text-balance text-[clamp(2rem,4.1vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.045em]">
                시작은 언제나,
                <br />
                30분 진단입니다
              </h3>
              <p className="mt-8 max-w-md text-base leading-8 text-foreground-muted">
                팔기 전에, 지금 모객 흐름의 어디서 새는지부터 봅니다. 진단 없이
                실행부터 권하지 않습니다.
              </p>
            </div>
            <ol className="border-t border-border lg:col-span-7">
              {serviceSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid gap-4 border-b border-border py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.15fr)] md:gap-6 md:py-9"
                >
                  <span className="text-sm font-medium text-accent">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="text-lg font-medium">{step.title}</h4>
                    {step.condition ? (
                      <p className="mt-2 text-xs text-foreground-subtle">
                        {step.condition}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-sm leading-7 text-foreground-muted md:text-base">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grid gap-12 border-t border-border py-24 md:py-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              BEFORE THE DIAGNOSIS
            </p>
            <h3 className="mt-8 text-balance text-[clamp(2rem,3.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.045em]">
              진단 전에
              <br />
              확인할 것들
            </h3>
          </div>
          <div className="border-y border-border lg:col-span-8">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-border last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-base font-medium marker:hidden md:py-7 md:text-lg">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl font-normal text-foreground-muted transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-6 text-sm leading-7 text-foreground-muted md:pb-7 md:text-base md:leading-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="relative overflow-hidden">
        <Image
          src="/work-hero.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/75" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-[1400px] items-center px-6 py-12 md:px-10 md:py-16">
          <div className="w-full border-y border-foreground/35 py-6 md:py-8">
            <div className="relative max-w-[1150px]">
              <h2 className="text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
                잘 만들었다는 확신이 있다면,
                <br />
                이제 고객이 선택할 이유를
                <br />
                선명하게 만들 차례입니다.
              </h2>
              <div className="mt-12 flex justify-end md:absolute md:right-0 md:top-1/2 md:mt-0 md:-translate-y-1/2">
                <DiagnosisCta ctaHref={ctaHref} compactLabel className="w-fit" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
