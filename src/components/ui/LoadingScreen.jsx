"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/i18n/useTranslation";

const MIN_DURATION = 2200;
const FADE_DURATION = 600;
const BAR_BLOCKS = 20;

const DOCKER_LINES = [
  {
    threshold: 4,
    content: <span className="text-gray-500">[+] Running 4/4</span>,
  },
  {
    threshold: 13,
    content: (
      <>
        <span className="font-bold text-emerald-400">✔</span>{" "}
        <span className="text-blue-300">Network portfolio_default</span>
        {"  "}
        <span className="text-emerald-400">Created</span>
      </>
    ),
  },
  {
    threshold: 22,
    content: (
      <>
        <span className="font-bold text-emerald-400">✔</span>{" "}
        <span className="text-blue-300">Container portfolio-db</span>
        {"     "}
        <span className="text-emerald-400">Started</span>
      </>
    ),
  },
  {
    threshold: 31,
    content: (
      <>
        <span className="font-bold text-emerald-400">✔</span>{" "}
        <span className="text-blue-300">Container portfolio-app</span>
        {"    "}
        <span className="text-emerald-400">Started</span>
      </>
    ),
  },
  {
    threshold: 40,
    content: (
      <>
        <span className="font-bold text-emerald-400">✔</span>{" "}
        <span className="text-blue-300">Container portfolio-proxy</span>
        {"  "}
        <span className="text-emerald-400">Started</span>
      </>
    ),
  },
  {
    threshold: 54,
    content: <span className="text-gray-500">Attaching to portfolio-app</span>,
  },
  {
    threshold: 68,
    content: (
      <>
        <span className="text-blue-300">portfolio-app</span>
        {"  "}
        <span className="text-gray-500">|</span>{" "}
        <span className="text-gray-100">▲ Next.js 15.3.8</span>
      </>
    ),
  },
  {
    threshold: 82,
    content: (
      <>
        <span className="text-blue-300">portfolio-app</span>
        {"  "}
        <span className="text-gray-500">|</span>{" "}
        <span className="font-bold text-emerald-400">✓</span>{" "}
        <span className="text-gray-100">Ready in 1.8s</span>
      </>
    ),
  },
];

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [isMounted, setIsMounted] = useState(true);
  const rafRef = useRef(null);
  const timeoutRefs = useRef([]);
  const completionHandled = useRef(false);
  const onCompleteRef = useRef(onLoadingComplete);
  onCompleteRef.current = onLoadingComplete;

  const { t } = useTranslation();

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const duration = prefersReducedMotion ? 350 : MIN_DURATION;
    const startedAt = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(nextProgress);

      if (nextProgress < 100) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (completionHandled.current) return;
      completionHandled.current = true;
      setHasCompleted(true);

      timeoutRefs.current.push(
        window.setTimeout(() => {
          onCompleteRef.current?.();
        }, 300)
      );

      timeoutRefs.current.push(
        window.setTimeout(() => {
          setIsMounted(false);
        }, FADE_DURATION + 350)
      );
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
      timeoutRefs.current = [];
    };
  }, []);

  if (!isMounted) return null;

  const filledBlocks = Math.round((progress / 100) * BAR_BLOCKS);
  const progressBar = `${"#".repeat(filledBlocks)}${".".repeat(
    Math.max(0, BAR_BLOCKS - filledBlocks)
  )}`;
  const progressLabel = `${String(Math.round(progress)).padStart(3, "0")}%`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t("loading")}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030712] px-4 sm:px-6"
      style={{
        opacity: hasCompleted ? 0 : 1,
        pointerEvents: hasCompleted ? "none" : "auto",
        transition: `opacity ${FADE_DURATION}ms ease`,
      }}
    >
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.13), transparent 55%), radial-gradient(circle at 80% 90%, rgba(34, 211, 238, 0.06), transparent 45%)",
        }}
      />

      <div className="relative w-full max-w-[900px] font-mono text-gray-300">
        <div className="mb-4 text-[10px] text-gray-300 sm:text-[13px]">
          <span className="text-cyan-400">raul@portfolio</span>{" "}
          <span className="text-gray-500">$</span>{" "}
          <span className="text-gray-100">docker compose up -d</span>
        </div>

        <div className="space-y-1 text-[10px] leading-relaxed sm:text-[13px]">
          {DOCKER_LINES.map((line) => {
            const isVisible = progress >= line.threshold;

            return (
              <div
                key={line.threshold}
                className="whitespace-pre"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(4px)",
                  transition: "opacity 180ms ease, transform 180ms ease",
                }}
              >
                {line.content}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-0.5 overflow-hidden whitespace-nowrap text-[10px] text-gray-500 sm:text-xs">
          <span>[</span>
          <span className="text-emerald-400">{progressBar}</span>
          <span>]</span>
          <span className="ml-2 tabular-nums text-gray-400">
            {progressLabel}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
