"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const DURATION_MS = 1100;
const COMPLETE_DELAY_MS = 125;
const FADE_OUT_DURATION_MS = 250;

function progressColor(progress: number): string {
  const t = progress / 100;
  const r = Math.round(255 + (239 - 255) * t);
  const g = Math.round(255 + (68 - 255) * t);
  const b = Math.round(255 + (68 - 255) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function OnboardingSplash() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let frameId = 0;
    let mounted = true;

    const tick = (now: number) => {
      if (!mounted) return;

      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / DURATION_MS) * 100));
      setProgress(next);

      if (next < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          if (!mounted) return;
          setFadeOut(true);
          window.setTimeout(() => {
            if (!mounted) return;
            setVisible(false);
            document.body.style.overflow = "";
          }, FADE_OUT_DURATION_MS);
        }, COMPLETE_DELAY_MS);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(frameId);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-250 ${
        fadeOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={fadeOut}
    >
      <Image
        src="/logo.png"
        alt="이퍼센트"
        width={1024}
        height={258}
        className="mb-5 h-7 w-auto md:h-9"
        priority
      />

      <div className="w-44 md:w-56">
        <div className="h-px w-full bg-border">
          <div
            className="h-full transition-[width] duration-75 ease-linear"
            style={{
              width: `${progress}%`,
              backgroundColor: progressColor(progress),
            }}
          />
        </div>
        <p className="mt-3 text-center text-xs tabular-nums tracking-wider text-foreground-muted">
          {progress}%
        </p>
      </div>
    </div>
  );
}
