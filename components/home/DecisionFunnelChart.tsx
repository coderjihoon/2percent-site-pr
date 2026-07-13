const stages = [
  { label: "01 / 유입", value: "100", width: 392 },
  { label: "02 / 관심", value: "72", width: 282 },
  { label: "03 / 비교", value: "31", width: 122 },
  { label: "04 / 선택", value: "8", width: 32 },
] as const;

export default function DecisionFunnelChart() {
  return (
    <figure
      className="relative h-full w-full overflow-hidden bg-background"
      aria-labelledby="decision-funnel-title"
    >
      <svg
        viewBox="0 0 640 400"
        className="block h-full w-full"
        role="img"
        aria-labelledby="decision-funnel-title decision-funnel-description"
      >
        <title id="decision-funnel-title">고객 선택 병목 전환 퍼널</title>
        <desc id="decision-funnel-description">
          유입 100, 관심 72, 비교 31, 선택 8의 개념적 지수로 고객이 선택을
          멈추는 구간을 표현한 차트입니다.
        </desc>

        <g fill="none" stroke="currentColor" className="text-border">
          <path d="M32 52H608" />
          <path d="M32 348H608" />
          <path d="M136 94V304" strokeDasharray="2 5" />
        </g>

        <text
          x="32"
          y="31"
          fill="currentColor"
          className="fill-accent text-[12px] font-medium tracking-[2.6px]"
        >
          PROCESS / DECISION FUNNEL
        </text>
        {stages.map((stage, index) => {
          const y = 100 + index * 54;
          const isGap = index >= 2;

          return (
            <g key={stage.label}>
              <text
                x="32"
                y={y + 17}
                fill="currentColor"
                className="fill-foreground-subtle text-[12px] font-medium tracking-[1.4px]"
              >
                {stage.label}
              </text>
              <rect
                x="136"
                y={y}
                width={stage.width}
                height="32"
                fill="currentColor"
                className={isGap ? "fill-accent" : "fill-foreground-muted"}
                opacity={isGap ? "1" : index === 0 ? "0.92" : "0.58"}
              />
              <text
                x={148 + stage.width}
                y={y + 21}
                fill="currentColor"
                className={
                  isGap
                    ? "fill-accent text-[14px] font-medium"
                    : "fill-foreground text-[14px] font-medium"
                }
              >
                {stage.value}
              </text>
            </g>
          );
        })}

        <text
          x="32"
          y="374"
          fill="currentColor"
          className="fill-foreground-subtle text-[11px] font-medium tracking-[1.8px]"
        >
          DIAGNOSE
        </text>
        <text
          x="159"
          y="374"
          fill="currentColor"
          className="fill-foreground-subtle text-[11px] font-medium tracking-[1.8px]"
        >
          DESIGN
        </text>
        <text
          x="264"
          y="374"
          fill="currentColor"
          className="fill-foreground-subtle text-[11px] font-medium tracking-[1.8px]"
        >
          VERIFY
        </text>
        <path d="M115 370h26m-5-4 5 4-5 4m96-4h22m-5-4 5 4-5 4" stroke="currentColor" className="text-foreground-subtle" />
      </svg>
      <figcaption className="sr-only">
        고객 선택 병목을 찾고, 선택 이유를 설계한 뒤 반응을 검증하는 이퍼센트의
        작업 방식입니다.
      </figcaption>
    </figure>
  );
}
