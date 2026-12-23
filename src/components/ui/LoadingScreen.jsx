"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/i18n/useTranslation";

const MIN_DURATION = 1800;
const FADE_DURATION = 700;
const BAR_BLOCKS = 24;

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false);
  const [isMounted, setIsMounted] = useState(true);
  const rafRef = useRef(null);
  const completionHandled = useRef(false);
  const onCompleteRef = useRef(onLoadingComplete);
  onCompleteRef.current = onLoadingComplete;

  const { t } = useTranslation();
  const linesValue = t("terminalLines");
  const lines = Array.isArray(linesValue) ? linesValue : [];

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

      window.setTimeout(() => {
        onCompleteRef.current?.();
      }, 350);

      window.setTimeout(() => {
        setIsMounted(false);
      }, FADE_DURATION + 350);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!isMounted) return null;

  const filledBlocks = Math.round((progress / 100) * BAR_BLOCKS);
  const progressBar = `${"█".repeat(filledBlocks)}${"░".repeat(
    Math.max(0, BAR_BLOCKS - filledBlocks)
  )}`;
  const isReady = progress >= 100;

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
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(37,99,235,0.16),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/70 shadow-2xl shadow-blue-950/30 backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-2 font-mono text-[11px] text-gray-500 sm:text-xs">
              raul@portfolio: ~
            </span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-gray-600">
              zsh
            </span>
          </div>

          <div className="space-y-1.5 p-4 font-mono text-xs leading-relaxed text-gray-300 sm:p-6 sm:text-sm">
            <p>
              <span className="text-cyan-400">raul@portfolio</span>
              <span className="text-gray-600">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-gray-600">$</span>{" "}
              <span className="text-gray-100">{t("terminalCommand")}</span>
            </p>

            <div className="space-y-1 pt-2">
              {lines.map((line, index) => {
                const threshold = (index / Math.max(1, lines.length)) * 100;
                const isVisible = progress >= threshold;

                return (
                  <p
                    key={line}
                    className="flex items-center gap-2"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? "translateY(0)" : "translateY(4px)",
                      transition: "opacity 300ms ease, transform 300ms ease",
                    }}
                  >
                    <span className="text-emerald-400">[</span>
                    <span className="text-emerald-400">ok</span>
                    <span className="text-emerald-400">]</span>
                    <span>{line}</span>
                  </p>
                );
              })}
            </div>

            <p
              className="flex items-center gap-2 pt-2 text-gray-100"
              style={{
                opacity: isReady ? 1 : 0,
                transition: "opacity 300ms ease",
              }}
            >
              <span className="text-blue-400">&gt;</span>
              <span>{t("terminalReady")}</span>
              <span
                className="inline-block h-4 w-2 animate-blink bg-cyan-400 align-middle"
                aria-hidden="true"
              />
            </p>

            <div className="flex items-center gap-2 pt-2 text-[10px] text-gray-500 sm:text-xs">
              <span className="text-gray-600">[</span>
              <span className="tracking-tight text-blue-400">{progressBar}</span>
              <span className="text-gray-600">]</span>
              <span className="tabular-nums text-gray-400">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
