"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface NewIndicatorProps {
  className?: string;
  /** How long the badge stays fully visible before fading out. */
  duration?: number;
  /** Start the timer only after the badge enters the viewport. */
  observeVisibility?: boolean;
  /** Accessible name for the newly added element. */
  label?: string;
}

export function NewIndicator({
  className,
  duration = 8000,
  observeVisibility = true,
  label = "New element",
}: NewIndicatorProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | undefined;

    const show = () => {
      setVisible(true);
      timer = setTimeout(() => setVisible(false), duration);
    };

    if (!observeVisibility || !("IntersectionObserver" in window)) {
      show();
    } else {
      const element = ref.current;
      if (!element) return;

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            show();
            observer?.disconnect();
          }
        },
        { threshold: 0.2, rootMargin: "0px 0px -24px 0px" },
      );

      observer.observe(element);
    }

    return () => {
      observer?.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [duration, observeVisibility]);

  return (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border border-current/30 bg-current/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-primary transition-all duration-700 ease-out",
        visible
          ? "scale-100 opacity-100"
          : "pointer-events-none scale-90 opacity-0",
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-current/60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-current" />
      </span>
      New
    </span>
  );
}
