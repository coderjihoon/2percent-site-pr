import Image from "next/image";
import Link from "next/link";
import HeroCanvas from "@/components/home/HeroCanvas";
import { getAllPortfolios } from "@/lib/portfolios";
import type { Portfolio } from "@/types/portfolio";

export const revalidate = 60;

const diagnosisPoints = [
  "가격을 말하기 전에 신뢰를 먼저 보이게 합니다.",
  "대표님의 강점을 고객이 이해하는 언어로 바꿉니다.",
  "문의 전까지의 판단 순서를 의도적으로 설계합니다.",
] as const;

const aiMetrics = [
  {
    value: "2x",
    label: "더 많은 컨셉 탐색",
  },
  {
    value: "35%",
    label: "브리프부터 납품까지 더 빠르게",
  },
  {
    value: "99%",
    label: "더 선명한 임팩트",
  },
] as const;

const principles = [
  {
    index: "01",
    title: "포지셔닝",
    body: "누구에게, 어떤 이유로 선택되어야 하는지 먼저 정리합니다.",
  },
  {
    index: "02",
    title: "메시지",
    body: "대표님의 강점이 고객 언어로 이해되도록 문장을 다듬습니다.",
  },
  {
    index: "03",
    title: "시각적 신뢰",
    body: "첫인상에서 가격과 품질을 납득시키는 기준을 만듭니다.",
  },
  {
    index: "04",
    title: "전환 흐름",
    body: "관심이 문의로 이어지도록 고객의 판단 순서를 설계합니다.",
  },
] as const;

function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-12 items-center gap-5 border border-accent bg-accent px-5 text-sm font-semibold text-foreground transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:px-6"
    >
      <span>{children}</span>
      <span
        className="h-px w-8 bg-foreground transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}

function PortfolioPreview({ portfolios }: { portfolios: Portfolio[] }) {
  if (portfolios.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 pb-20 md:px-10 md:pb-28">
        <p className="border-y border-border py-10 text-sm text-foreground-muted">
          대표 포트폴리오를 준비 중입니다.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 pb-20 md:px-10 md:pb-28">
      <div className="divide-y divide-border border-y border-border">
        {portfolios.map((portfolio, index) => (
          <Link
            key={portfolio.slug}
            href={`/${portfolio.slug}`}
            className="group grid grid-cols-1 gap-6 py-8 transition-colors hover:bg-surface md:grid-cols-[92px_minmax(0,1fr)_minmax(260px,420px)] md:items-center md:gap-8 md:px-4"
          >
            <span className="font-serif text-5xl leading-none text-foreground-subtle transition-colors group-hover:text-accent md:text-6xl">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="block min-w-0">
              <span className="block text-2xl font-semibold leading-tight text-foreground md:text-4xl">
                {portfolio.title}
              </span>
              <span className="mt-3 block text-sm text-foreground-muted">
                {[portfolio.client, portfolio.year].filter(Boolean).join(" / ")}
              </span>
              {portfolio.summary ? (
                <span className="mt-5 block max-w-[42rem] text-sm leading-7 text-foreground-muted md:text-base">
                  {portfolio.summary}
                </span>
              ) : null}
            </span>

            <span className="relative block aspect-[16/10] overflow-hidden bg-surface md:aspect-[5/3]">
              <Image
                src={portfolio.thumbnail.src}
                alt={portfolio.thumbnail.alt ?? portfolio.title}
                fill
                className="object-cover opacity-82 grayscale transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
                sizes="(max-width: 767px) 100vw, 420px"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  const portfolios = (await getAllPortfolios()).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-accent"
          aria-hidden="true"
        />
        <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1600px] grid-cols-1 md:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,0.72fr)]">
          <div className="relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-between px-6 py-10 md:min-h-[calc(100svh-5rem)] md:px-10 md:py-12 lg:pr-0">
            <div className="flex items-start justify-between gap-8 text-[11px] font-medium uppercase leading-relaxed tracking-[0.22em] text-foreground-subtle">
              <p>2percent brand strategy</p>
            </div>

            <div className="pb-8 pt-20 md:pt-28 lg:pb-12">
              <div className="max-w-[980px]">
                <h1 className="hero-fade-up hero-fade-up-delay-1 text-[clamp(4.6rem,8.4vw,8.8rem)] font-semibold leading-[0.84] tracking-normal text-foreground">
                  Beyond
                  <br />
                  average,
                  <br />
                  into
                  <br />
                  choice
                </h1>
              </div>
            </div>

            <div className="border-t border-border pt-7">
              <div>
                <p className="text-[clamp(1.35rem,2.3vw,2.35rem)] font-semibold leading-tight tracking-normal">
                  단 2%, 고객에게 선택받는 브랜드로 만듭니다.
                </p>
                <p className="mt-4 max-w-[42rem] text-sm leading-7 text-foreground-muted md:text-base">
                  제품력과 대표님의 경험이 고객에게 충분히 보이도록, 브랜드의
                  기준과 표현, 문의 흐름을 함께 정리합니다.
                </p>
                <div className="mt-7">
                  <PrimaryLink href="/contact">브랜드 진단 문의하기</PrimaryLink>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-55 lg:pointer-events-auto lg:relative lg:inset-auto lg:min-h-0 lg:border-l lg:border-border lg:opacity-100">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_42%,rgba(239,68,68,0.2),transparent_27%),linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(0,0,0,0)_34%),#030303]" />
            <HeroCanvas />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.42)_38%,rgba(0,0,0,0)_72%),linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.72)_100%)] lg:bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.74)_100%),linear-gradient(90deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0)_52%)]" />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-20 md:px-10 md:pb-36 md:pt-28">
          <div className="border-t border-border pt-10 md:pt-16">
            <div className="grid grid-cols-1 gap-14 md:gap-20 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
                  AI-Forward Design
                </p>
                <h2 className="mt-6 max-w-[820px] text-[clamp(3.3rem,7.4vw,8.4rem)] font-semibold leading-[0.86] tracking-normal">
                  The Studio,
                  <br />
                  Augmented.
                </h2>
                <p className="mt-8 max-w-[36rem] border-l border-accent pl-5 text-base leading-8 text-foreground-muted md:text-lg md:leading-9">
                  AI를 디자인 전 과정에 통합합니다. 손맛을 대체하기 위해서가
                  아니라, 탐색과 반복의 속도를 높여 더 나은 결과를 만들기
                  위해서입니다.
                </p>
              </div>

              <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
                <div className="divide-y divide-border border-y border-border">
                  {aiMetrics.map((metric) => (
                    <div
                      key={metric.value}
                      className="grid grid-cols-[minmax(7rem,0.42fr)_minmax(0,1fr)] items-end gap-6 py-8 md:gap-10 md:py-10"
                    >
                      <p className="font-serif text-[clamp(4.5rem,9vw,7.5rem)] font-light leading-none tracking-normal text-foreground">
                        {metric.value}
                      </p>
                      <p className="pb-3 text-right text-xs font-medium uppercase leading-6 tracking-[0.2em] text-foreground-muted md:pb-4">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          className="absolute left-6 top-16 hidden text-[clamp(8rem,17vw,18rem)] font-semibold leading-none text-surface md:block"
          aria-hidden="true"
        >
          2%
        </div>
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              The problem
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="max-w-[900px] text-[clamp(2.7rem,6.6vw,7.5rem)] font-semibold leading-[0.9] tracking-normal">
              좋은 제품이
              <br />
              평균처럼 보이는 순간
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(280px,0.55fr)] md:items-start">
              <p className="max-w-[680px] text-lg leading-9 text-foreground-muted md:text-xl md:leading-10">
                고객은 제품만 보고 결정하지 않습니다. 보이는 말, 가격을
                설명하는 방식, 후기와 포트폴리오의 순서, 문의 전까지의
                경험을 함께 보고 판단합니다. 이 구조가 약하면 좋은 제품도
                평균처럼 보입니다.
              </p>
              <div className="border-l border-accent pl-5">
                <p className="text-3xl font-semibold leading-none text-accent">
                  Not more noise.
                </p>
                <p className="mt-4 text-sm leading-7 text-foreground-muted">
                  더 많이 노출되기 전에, 먼저 다르게 선택될 기준을 만들어야
                  합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[radial-gradient(circle_at_78%_18%,rgba(239,68,68,0.18),transparent_28%),#080808]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              Shift the standard
            </p>
            <h2 className="mt-6 max-w-[620px] text-[clamp(2.4rem,5vw,5.8rem)] font-semibold leading-[0.94] tracking-normal">
              노출보다 중요한 것은 가격을 납득시키는 브랜드 구조입니다.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-10 text-foreground md:text-2xl md:leading-[1.65]">
              2percent는 더 많이 알리는 일보다 먼저, 더 비싸도 선택할
              이유를 만듭니다.
            </p>
            <ul className="mt-10 divide-y divide-border border-y border-border">
              {diagnosisPoints.map((point, index) => (
                <li
                  key={point}
                  className="grid grid-cols-[4rem_minmax(0,1fr)] gap-5 py-6"
                >
                  <span className="font-serif text-3xl leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base leading-8 text-foreground-muted md:text-lg">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              What we organize
            </p>
            <p className="mt-6 max-w-[18rem] text-sm leading-7 text-foreground-muted">
              흩어진 장점을 네 가지 기준으로 재배열합니다.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {principles.map((item) => (
                <article
                  key={item.title}
                  className="group grid grid-cols-[4.5rem_minmax(0,1fr)] gap-5 py-8 md:grid-cols-[7rem_minmax(180px,0.45fr)_minmax(0,1fr)] md:gap-8 md:py-10"
                >
                  <span className="font-serif text-4xl leading-none text-foreground-subtle transition-colors group-hover:text-accent md:text-6xl">
                    {item.index}
                  </span>
                  <h3 className="text-2xl font-semibold leading-tight tracking-normal md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="col-start-2 max-w-[34rem] text-sm leading-7 text-foreground-muted md:col-start-auto md:text-base md:leading-8">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              Selected work
            </p>
            <h2 className="mt-6 max-w-[820px] text-[clamp(2.5rem,5.6vw,6.5rem)] font-semibold leading-[0.9] tracking-normal">
              실제로 정리한 브랜드의 결과
            </h2>
          </div>
          <Link
            href="/work"
            className="group inline-flex min-h-11 items-center gap-4 self-start border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:self-auto"
          >
            <span>전체 작업 보기</span>
            <span
              className="h-px w-7 bg-current transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
        <PortfolioPreview portfolios={portfolios} />
      </section>

      <section className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(3.6rem,7vw,6rem)] font-semibold leading-[0.92] tracking-normal">
              Connect
              <br />
              with us.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-snug tracking-normal text-foreground">
              브랜드 진단과 프로젝트 문의를 남겨주시면, 확인 후 순차적으로
              답변드리겠습니다.
            </p>
            <p className="mt-7 max-w-[620px] text-base leading-8 text-foreground-muted md:text-lg">
              지금의 브랜드가 가격, 신뢰, 문의 전환을 충분히 설명하고 있는지
              함께 점검해 보겠습니다. 간단한 상황과 고민을 알려주시면 필요한
              방향부터 정리해드립니다.
            </p>
            <div className="mt-10">
              <PrimaryLink href="/contact">브랜드 진단 문의하기</PrimaryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
