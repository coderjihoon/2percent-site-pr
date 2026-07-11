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

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible) {
          setActiveIndex(Number(mostVisible.target.getAttribute("data-step")));
        }
      },
      { rootMargin: "-20% 0px -30%", threshold: [0.25, 0.5, 0.75] },
    );

    stepRefs.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="mt-10 border-y border-border">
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
              className="problem-story-step grid min-h-[52svh] content-center items-start gap-6 py-14 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-10 md:py-20"
            >
              <span className="text-xs font-medium text-accent">
                {step.number}
              </span>
              {step.type === "heading" ? (
                <h2 className="-mt-[0.25em] max-w-[900px] text-balance text-[clamp(2rem,3.4vw,3.75rem)] font-medium leading-[1.08] tracking-tight">
                  {step.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              ) : (
                <p
                  className={`-mt-[0.25em] max-w-3xl text-[clamp(1.25rem,2.1vw,2rem)] leading-[1.55] tracking-tight text-foreground ${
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
