import type { Metadata } from "next";
import Image from "next/image";
import CaseCarousel, {
  type MarketingCase,
} from "@/components/home/CaseCarousel";
import DecisionFunnelChart from "@/components/home/DecisionFunnelChart";
import FaqList from "@/components/home/FaqList";
import MediaFrame from "@/components/home/MediaFrame";
import ProblemScrollStory from "@/components/home/ProblemScrollStory";
import { getAllPortfolios } from "@/lib/portfolios";
import type { Portfolio } from "@/types/portfolio";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "잘 만든 이유를, 고객이 선택할 이유로",
  description:
    "이퍼센트는 잘 만든 제품·공간·서비스가 발견되고, 이해되고, 선택되기까지의 마케팅을 진단하고 실행합니다.",
};

const BOOKING_URL = "";

const methods = [
  {
    number: "01",
    title: "한 문장으로 정합니다.",
    body: "누구에게 왜 필요한지, 고객이 선택해야 할 이유를 선명하게 만듭니다.",
  },
  {
    number: "02",
    title: "모든 구성에서 증명합니다.",
    body: "가격·구성·혜택·콘텐츠·상세페이지·홈페이지·광고가 같은 이유를 말하게 합니다.",
  },
  {
    number: "03",
    title: "결과로 다음 행동을 정합니다.",
    body: "가설을 세우고 실행한 뒤, 반응을 확인해 다음 우선순위를 결정합니다.",
  },
] as const;

const diagnosisSteps = [
  "되는시간에서 일정과 업체명(이름란)·전화번호를 남깁니다.",
  "이퍼센트가 홈페이지·판매 페이지·SNS·후기를 먼저 점검합니다.",
  "온라인 미팅에서 60분 동안 선택과 매출을 막는 핵심 문제 하나를 진단합니다.",
  "진단 종료 후 24시간 안에 진단 노트와 3개월 제안서를 전달합니다.",
] as const;

const diagnosisOutputs = [
  {
    title: "진단 노트",
    mediaLabel: "Diagnosis note / cover",
    items: [
      "현재 마케팅에 대한 결론",
      "선택과 매출을 막는 핵심 문제 1개",
      "문제의 근거와 원인 가설",
    ],
  },
] as const;

const faqs = [
  {
    question: "어떤 사업에 적합한가요?",
    answer:
      "제품·공간·서비스에는 자신 있지만 고객의 선택과 매출이 기대만큼 따라오지 않고, 무엇부터 바꿔야 할지 선명하지 않은 대표님께 적합합니다. 팔로워 증가나 단기 광고 집행만 원하는 경우에는 맞지 않을 수 있습니다.",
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

function BookingLink({
  placement,
  className = "",
}: {
  placement: "hero" | "diagnosis" | "final";
  className?: string;
}) {
  const classes = `inline-flex min-h-12 items-center justify-between gap-4 border border-accent px-5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:px-6 ${className}`;

  if (!BOOKING_URL) {
    return (
      <span
        className={`${classes} cursor-not-allowed bg-accent/60 text-foreground/75`}
        aria-disabled="true"
        title="예약 링크 준비 중"
      >
        마케팅 진단받기(30분)
        <span aria-hidden="true">↗</span>
      </span>
    );
  }

  const url = new URL(BOOKING_URL);
  url.searchParams.set("utm_source", "2percent_home");
  url.searchParams.set("utm_medium", "website");
  url.searchParams.set("utm_content", placement);

  return (
    <a
      href={url.toString()}
      className={`${classes} bg-accent text-foreground hover:bg-accent-hover`}
    >
      마케팅 진단받기(30분)
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
      {children}
    </p>
  );
}

export default async function Home() {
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
        {
          title: "출발점",
          body: "고기의 맛과 품질에 대한 만족도는 높았지만, 복잡한 메뉴판과 어수선한 플레이스 사진 때문에 방문과 주문을 결정할 이유가 직관적으로 보이지 않았습니다.",
        },
        {
          title: "진단",
          body: "유입만 늘리는 것으로는 부족했습니다. 고객을 플레이스로 데려오는 광고와, 방문·주문 직전에 보는 메뉴판·대표 사진을 함께 바꿔야 했습니다.",
        },
        {
          title: "실행",
          body: "네이버 플레이스 유입 광고를 세팅하고, 메뉴판을 전면 재설계했으며, 플레이스 대표 사진과 릴스 콘텐츠를 개선했습니다.",
        },
        {
          title: "검증",
          body: "9일간 광고비 24만 원으로 플레이스 방문 1,903회를 만들었습니다. 마케팅 직후 플레이스 유입은 29%, 한 달 만에 전화 문의는 125% 증가했고, 릴스는 12만 회 노출되었습니다.",
        },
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
        {
          title: "출발점",
          body: "저소음·디자인·타건감 등 장점은 많았지만, 기존 키보드와 구분되는 선택 이유가 선명하지 않았습니다.",
        },
        {
          title: "진단",
          body: "광고 CTR 4~5%로 클릭과 유입은 정상 범위였지만 구매 전환이 병목이었습니다. 20·30대 여성 직장인에게는 스펙의 나열보다 책상 위에 두고 싶은 미감과 일하는 시간의 분위기가 더 중요하다고 판단했습니다.",
        },
        {
          title: "변화",
          body: "색감·소리·공간을 하나로 묶는 ‘뮤트톤 키보드’로 포지셔닝하고, 상세페이지와 콘텐츠의 메시지를 같은 방향으로 재설계했습니다.",
        },
      ],
      href: worksy ? `/${worksy.slug}` : undefined,
      linkLabel: "웍시 사례 보기",
    },
  ];

  return (
    <article>
      <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden md:min-h-[calc(100svh-5rem)]">
        <Image
          src="/home-hero-consultation.png"
          alt="마케팅 진단을 진행하는 이퍼센트"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.52)_0%,rgba(0,0,0,0.7)_52%,rgba(0,0,0,0.9)_100%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1400px] flex-col items-start justify-center px-6 py-20 text-left md:min-h-[calc(100svh-5rem)] md:px-10">
          <p className="hero-fade-up border border-foreground/30 bg-background/35 px-4 py-2 text-xs font-medium text-foreground/85 backdrop-blur-sm md:text-sm">
            잘 만드는 일과, 잘 파는 일은 다릅니다.
          </p>
          <h1 className="hero-fade-up hero-fade-up-delay-1 mt-7 max-w-[1100px] text-balance text-[clamp(2.5rem,4.5vw,5rem)] font-medium leading-[1.02] tracking-tight">
            잘 만든 이유를,
            <br />
            고객이 선택할 이유로
          </h1>
          <p className="hero-fade-up hero-fade-up-delay-1 mt-8 max-w-[690px] text-[0.9375rem] leading-8 text-foreground/80 md:text-[1.0625rem]">
            이퍼센트는 잘 만든 제품·공간·서비스가 고객에게 발견되고,
            <br />
            이해되고, 선택되기까지의 마케팅을 설계하고 실행합니다.
          </p>
          <div className="hero-fade-up hero-fade-up-delay-1 mt-8 flex flex-col items-start">
            <BookingLink placement="hero" />
          </div>
        </div>
      </section>

      <ProblemScrollStory />

      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
          <SectionLabel>02. How we work</SectionLabel>
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <h2 className="text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
                실행을 늘리기 전에,
                <br />
                선택이 멈춘 지점부터 찾습니다.
              </h2>
              <p className="mt-8 max-w-xl text-[0.9375rem] leading-8 text-foreground-muted md:text-[1.0625rem]">
                잘 만든 이유가 고객의 선택 이유가 되도록 잘 팔리는 마케팅을
                다시 설계합니다.
              </p>
              <div className="mt-12">
                <div className="aspect-[16/10] overflow-hidden border border-border">
                  <DecisionFunnelChart />
                </div>
                <div className="mt-4 flex gap-5 text-xs font-medium uppercase tracking-[0.16em] text-foreground-subtle">
                  <span className="text-accent">01 Diagnose</span>
                  <span>02 Design</span>
                  <span>03 Verify</span>
                </div>
              </div>
            </div>
            <div className="divide-y divide-border border-y border-border lg:self-end">
              {methods.map((method) => (
                <article
                  key={method.number}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-5 py-7 md:grid-cols-[4rem_minmax(0,1fr)] md:py-9"
                >
                  <span className="text-xs font-medium text-accent">
                    {method.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium md:text-2xl">
                      {method.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-foreground-muted md:text-base md:leading-8">
                      {method.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <SectionLabel>03. Experience & cases</SectionLabel>
          <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.72fr)] lg:gap-x-24 lg:gap-y-8">
            <h2 className="text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
              직접 팔아본 경험에서,
              <br />
              선택이 매출이 되는 과정을
              <br />
              배웠습니다.
            </h2>
            <p className="max-w-2xl text-[0.9375rem] leading-8 text-foreground-muted md:text-[1.0625rem] md:leading-9 lg:col-start-1">
              이퍼센트는 조언만 해온 팀이 아닙니다. 노크노크를 2년간 직접
              운영해 누적 매출 5억+를 만들었고, 이 경험을 만든 대표가 모든
              마케팅 진단을 직접 진행합니다.
            </p>
          </div>
        </div>
        <div className="mt-14 md:mt-20">
          <CaseCarousel cases={cases} />
        </div>
      </section>

      <section id="diagnosis" className="border-b border-border bg-surface">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
          <SectionLabel>04. 60min diagnosis</SectionLabel>
          <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(420px,1fr)] lg:gap-24">
            <div>
              <h2 className="text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
                정밀한 온라인 마케팅 진단으로, 막힌 문제 하나와 그 해결법을
                찾습니다.
              </h2>
              <p className="mt-8 max-w-2xl text-[0.9375rem] leading-8 text-foreground-muted md:text-[1.0625rem]">
                60분 동안 선택과 매출을 막는 가장 큰 문제 하나를 진단하고,
                그 문제를 해결할 3개월 실행안을 설계해 제안합니다.
              </p>
              <div className="mt-9 max-w-[320px]">
                <BookingLink placement="diagnosis" className="w-full" />
              </div>
            </div>
            <ol className="divide-y divide-border border-y border-border">
              {diagnosisSteps.map((step, index) => (
                <li
                  key={step}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-5 py-7 md:grid-cols-[4rem_minmax(0,1fr)] md:py-8"
                >
                  <span className="text-xs font-medium text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.9375rem] leading-8 md:text-[1.0625rem]">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-20 border-y border-border">
            {diagnosisOutputs.map((output) => (
              <article
                key={output.title}
                className="grid gap-10 py-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:items-center md:gap-16"
              >
                <MediaFrame
                  label={output.mediaLabel}
                  className="aspect-[4/3]"
                />
                <div>
                  <h3 className="text-2xl font-medium md:text-3xl">
                    {output.title}
                  </h3>
                  <ul className="mt-6 space-y-3 text-sm leading-7 text-foreground-muted md:mt-8 md:text-base">
                    {output.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="text-accent" aria-hidden="true">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
          <SectionLabel>05. FAQ</SectionLabel>
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(220px,0.42fr)_minmax(0,1fr)] lg:gap-24">
            <h2 className="text-[clamp(2rem,3vw,3.25rem)] font-medium leading-[1.08] tracking-tight">
              진단 전에
              <br />
              확인할 것들
            </h2>
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Image
          src="/work-hero.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-black/75"
          aria-hidden="true"
        />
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
                <BookingLink placement="final" className="w-fit" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
