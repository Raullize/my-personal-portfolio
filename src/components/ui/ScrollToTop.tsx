"use client";

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const getScrollProgress = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body?.scrollHeight || 0
  );
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
  const maxScroll = Math.max(scrollHeight - viewportHeight, 0);

  if (maxScroll === 0) return 0;
  return Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const animationRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsVisible(window.scrollY > 300);
      setScrollProgress(getScrollProgress());
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleUpdate) : null;
    observer?.observe(document.documentElement);
    if (document.body) observer?.observe(document.body);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer?.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const startY = window.scrollY;
    if (startY <= 0) {
      setScrollProgress(0);
      return;
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
      return;
    }

    const duration = Math.min(900 + startY * 0.15, 1200);
    const startTime = performance.now();
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

    const step = now => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = easeOutCubic(progress);

      window.scrollTo(0, Math.round(startY * (1 - easedProgress)));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(step);
      } else {
        animationRef.current = null;
        window.scrollTo(0, 0);
      }
    };

    animationRef.current = requestAnimationFrame(step);
  };

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div
      aria-hidden={!isVisible}
      className={`${isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}
                    fixed bottom-8 right-8 z-50 transform transition-all duration-300 ease-in-out`}
    >
      <div className="relative w-14 h-14">
        <svg
          className="absolute inset-0 w-full h-full transform -rotate-90"
          viewBox="0 0 56 56"
        >
          <circle
            cx="28"
            cy="28"
            r="26"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="2"
            fill="none"
          />
          <circle
            cx="28"
            cy="28"
            r="26"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        <button
          type="button"
          onClick={scrollToTop}
          tabIndex={isVisible ? 0 : -1}
          className="absolute top-1 left-1 w-12 h-12 rounded-full bg-primary-600 hover:bg-primary-700 text-white
                     shadow-lg transform transition-all duration-300 ease-in-out
                     flex items-center justify-center focus:outline-none"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default ScrollToTop;
