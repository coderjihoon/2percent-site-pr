"use client";

import Link from "next/link";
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
  accent?: string;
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
  const activeIndexRef = useRef(0);
  const wheelLockedRef = useRef(false);
  const wheelUnlockTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(index, cases.length - 1));
      const track = trackRef.current;
      const target = track?.children.item(nextIndex) as HTMLElement | null;

      target?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    },
    [cases.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIndex = activeIndexRef.current + direction;

      // At either end, let the browser resume normal page scrolling.
      if (nextIndex < 0 || nextIndex >= cases.length) return;

      event.preventDefault();
      if (wheelLockedRef.current) return;

      wheelLockedRef.current = true;
      goTo(nextIndex);

      if (wheelUnlockTimeoutRef.current) {
        window.clearTimeout(wheelUnlockTimeoutRef.current);
      }
      wheelUnlockTimeoutRef.current = window.setTimeout(() => {
        wheelLockedRef.current = false;
      }, 450);
    };

    track.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", handleWheel);
      if (wheelUnlockTimeoutRef.current) {
        window.clearTimeout(wheelUnlockTimeoutRef.current);
      }
    };
  }, [cases.length, goTo]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const index = cases.findIndex(
          (item) => item.id === visible.target.getAttribute("data-case-id"),
        );
        if (index >= 0) {
          activeIndexRef.current = index;
          setActiveIndex(index);
        }
      },
      { root: track, threshold: [0.55, 0.75] },
    );

    Array.from(track.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [cases]);

  return (
    <div>
      <div
        ref={trackRef}
        className="case-carousel-track flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-6 pb-3 md:gap-6 md:px-10 min-[1480px]:px-[max(2.5rem,calc((100vw-1400px)/2))]"
        aria-label="이퍼센트 운영 및 개선 사례"
      >
        {cases.map((item) => (
          <article
            key={item.id}
            data-case-id={item.id}
            className="flex min-h-[600px] w-[calc(100vw-3rem)] shrink-0 snap-start flex-col border border-border bg-surface p-7 sm:w-[78vw] md:min-h-[620px] md:w-[min(76vw,980px)] md:p-10 lg:p-12"
          >
            <div className="flex items-start justify-between gap-6 border-b border-border pb-6">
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

            <div className="flex flex-1 flex-col pt-8 md:pt-10">
              <p className="max-w-[800px] text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl">
                {item.headline}
              </p>
              {item.accent ? (
                <p className="mt-5 text-sm font-medium leading-7 text-accent md:text-base">
                  {item.accent}
                </p>
              ) : null}

              <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-x-10">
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

              <div className="mt-auto pt-10">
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
          </article>
        ))}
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
