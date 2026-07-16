"use client";

import Link from "next/link";
import MediaFrame from "@/components/home/MediaFrame";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export type MarketingCase = {
  id: string;
  index: string;
  label: string;
  name: string;
  headline: string;
  mediaLabel: string;
  images: readonly {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  }[];
  accent?: string;
  highlights?: readonly string[];
  paragraphs: { title?: string; body: string }[];
  href?: string;
  linkLabel: string;
};

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${direction === "left" ? "rotate-180" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M14 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CaseCarousel({ cases }: { cases: MarketingCase[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeHeight, setActiveHeight] = useState<number>();

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(index, cases.length - 1));
      const track = trackRef.current;
      const target = track?.children.item(nextIndex) as HTMLElement | null;

      if (track && target) {
        track.scrollTo({
          left: target.offsetLeft - track.offsetLeft,
          behavior: "smooth",
        });
      }
      setActiveIndex(nextIndex);
    },
    [cases.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frameId: number | null = null;

    const updateActiveIndex = () => {
      frameId = null;
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;

      const index = cards.reduce((closestIndex, card, cardIndex) => {
        const closestDistance = Math.abs(
          cards[closestIndex].offsetLeft - track.scrollLeft,
        );
        const cardDistance = Math.abs(card.offsetLeft - track.scrollLeft);
        return cardDistance < closestDistance ? cardIndex : closestIndex;
      }, 0);

      setActiveIndex((currentIndex) =>
        currentIndex === index ? currentIndex : index,
      );
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveIndex);
    };

    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    updateActiveIndex();

    return () => {
      track.removeEventListener("scroll", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [cases.length]);

  useEffect(() => {
    const activeCase = trackRef.current?.children.item(activeIndex) as
      | HTMLElement
      | null;
    if (!activeCase) return;

    const updateHeight = () => setActiveHeight(activeCase.offsetHeight);
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(activeCase);
    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <div>
      <div
        ref={trackRef}
        className="case-carousel-track flex items-start snap-x snap-proximity gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth px-6 pb-3 md:gap-6 md:px-10 min-[992px]:px-[max(2.5rem,calc((149.2537vw-1400px)/2))]"
        style={
          activeHeight
            ? { height: `calc(${activeHeight}px + 0.75rem)` }
            : undefined
        }
        aria-label="이퍼센트 운영 및 개선 사례"
      >
        {cases.map((item) => {
          const portraitImageCount = item.images.filter(
            (image) =>
              image.width !== undefined &&
              image.height !== undefined &&
              image.height > image.width,
          ).length;
          const imageLimit = portraitImageCount >= 2 ? 2 : 3;
          const usesPortraitLayout = portraitImageCount >= 2;
          const visibleImages =
            item.images.length > 0 ? item.images.slice(0, imageLimit) : [undefined];

          return (
            <article
            key={item.id}
            data-case-id={item.id}
            className="flex min-h-[600px] w-[calc(149.2537vw-3rem)] shrink-0 snap-start flex-col border border-border bg-surface p-7 sm:w-[116.4179vw] md:min-h-[620px] md:w-[min(113.4328vw,980px)] md:p-10 lg:p-12"
          >
            <div
              data-case-marker={item.id}
              className="flex items-start justify-between gap-6 border-b border-border pb-6"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  {item.label}
                </p>
                <h3 className="mt-3 text-2xl font-medium md:text-3xl">
                  {item.name}
                </h3>
              </div>
              <span className="text-xs text-foreground-subtle">
                {item.index}
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.72fr)] lg:gap-10">
              <div
                className={`grid self-start gap-3 lg:order-2 ${
                  usesPortraitLayout
                    ? "grid-cols-1 items-start"
                    : `h-[360px] grid-cols-1 sm:h-[420px] lg:h-[480px] ${
                        visibleImages.length >= 3
                          ? "grid-rows-3"
                          : visibleImages.length === 2
                            ? "grid-rows-2"
                            : "grid-rows-1"
                      }`
                }`}
              >
                {visibleImages.map((image, index) => (
                  <MediaFrame
                    key={image?.src ?? "placeholder"}
                    label={`${item.mediaLabel} / ${String(index + 1).padStart(2, "0")}`}
                    image={image}
                    fillImage={!usesPortraitLayout}
                    sizes="(max-width: 1023px) 50vw, 240px"
                    className={`min-w-0 ${usesPortraitLayout ? "self-start" : ""}`}
                  />
                ))}
              </div>
              <div className="flex min-w-0 flex-col lg:order-1">
                <p className="max-w-[800px] whitespace-pre-line text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
                  {item.headline}
                </p>
                {item.accent ? (
                  <p className="mt-5 text-sm font-medium leading-7 text-accent md:text-base">
                    {item.accent}
                  </p>
                ) : null}

                {item.highlights ? (
                  <div className="mt-7 border-y border-border py-5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                      핵심 성과
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm leading-7 text-foreground-muted md:gap-x-8 md:text-base">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="text-accent" aria-hidden="true">
                            —
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-8 grid gap-6 md:gap-x-10">
                  {item.paragraphs.map((paragraph, index) => (
                    <p
                      key={`${item.id}-${paragraph.title ?? index}`}
                      className="text-sm leading-7 text-foreground-muted md:text-base md:leading-8"
                    >
                      {paragraph.title ? (
                        <strong className="mr-2 font-medium text-foreground">
                          {paragraph.title}
                        </strong>
                      ) : null}
                      {paragraph.body}
                    </p>
                  ))}
                </div>

                <div
                  className={item.id === "knockknock" ? "pt-8" : "mt-auto pt-8"}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center gap-4 text-sm font-medium transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {item.linkLabel}
                      <ArrowIcon direction="right" />
                    </Link>
                  ) : (
                    <span className="inline-flex min-h-11 items-center text-sm text-foreground-subtle">
                      사례 페이지 준비 중
                    </span>
                  )}
                </div>
              </div>
            </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-6 flex max-w-[1400px] items-center justify-between gap-6 px-6 md:px-10">
        <div className="flex gap-2" aria-label="사례 페이지">
          {cases.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              className={`h-1 transition-[width,background-color] duration-300 ${
                index === activeIndex
                  ? "w-10 bg-accent"
                  : "w-5 bg-foreground-subtle hover:bg-foreground-muted"
              }`}
              aria-label={`${item.name} 사례 보기`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="flex h-11 w-11 items-center justify-center border border-border transition-colors hover:border-foreground-muted disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="이전 사례"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === cases.length - 1}
            className="flex h-11 w-11 items-center justify-center border border-border transition-colors hover:border-foreground-muted disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="다음 사례"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
