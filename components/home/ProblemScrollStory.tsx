"use client";

import { useEffect, useRef, useState } from "react";

type StoryStep = {
  number: string;
  type?: "heading";
  emphasis?: boolean;
  lines: readonly string[];
};

const steps: readonly StoryStep[] = [
  {
    number: "01",
    type: "heading",
    lines: [
      "제품은 완성됐는데,",
      "선택할 이유는 아직 확실하지 않을 수 있습니다.",
    ],
  },
  {
    number: "02",
    lines: [
      "제품에는 자신 있는데 설명할수록 말은 길어집니다.",
      "콘텐츠는 쌓이고 광고비는 나가는데,",
      "무엇이 고객을 움직였는지는 알기 어렵습니다.",
    ],
  },
  {
    number: "03",
    lines: [
      "문제는 더 많이 알리는 것이 아닐 수 있습니다.",
      "누구에게 왜 필요한지, 왜 지금 선택해야 하는지가",
      "먼저 보여야 합니다.",
    ],
  },
  {
    number: "04",
    emphasis: true,
    lines: [
      "좋다고 해서 저절로 선택되지는 않습니다.",
      "고객이 선택할 이유가 보여야 움직입니다.",
    ],
  },
] as const;

export default function ProblemScrollStory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId: number | null = null;

    const updateActiveStep = () => {
      frameId = null;
      const activationLine = window.innerHeight * 0.52;
      let nextIndex = 0;

      stepRefs.current.forEach((step, index) => {
        if (!step) return;

        const { top, height } = step.getBoundingClientRect();
        if (top + height / 2 <= activationLine) {
          nextIndex = index;
        }
      });

      setActiveIndex((currentIndex) =>
        currentIndex === nextIndex ? currentIndex : nextIndex,
      );
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveStep);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="border-y border-border">
          <p className="pt-8 text-xs font-medium uppercase tracking-[0.18em] text-accent md:pt-10">
            01. The problem
          </p>
          {steps.map((step, index) => (
            <article
              key={step.number}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              data-step={index}
              data-active={activeIndex === index}
              className="problem-story-step-shell flex min-h-[38.806svh] items-center py-7 md:py-10"
            >
              <div className="problem-story-step grid w-full items-start gap-6 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-10">
                <span className="text-xs font-medium text-accent">
                  {step.number}
                </span>
                {step.type === "heading" ? (
                  <h2 className="-mt-[0.25em] flex max-w-3xl flex-col gap-4 text-[clamp(1.25rem,3.1343vw,2rem)] font-medium leading-[1.55] tracking-tight md:gap-5">
                    {step.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h2>
                ) : (
                  <p
                    className={`-mt-[0.25em] flex max-w-3xl flex-col gap-4 text-[clamp(1.25rem,3.1343vw,2rem)] leading-[1.55] tracking-tight text-foreground md:gap-5 ${
                      step.emphasis ? "font-medium" : ""
                    }`}
                  >
                    {step.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
