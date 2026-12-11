"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Media } from "./Media";
import { Icon } from "./Icon";

export interface CarouselItem {
  slide: string;
  alt?: string;
}

export interface CarouselProps {
  items: CarouselItem[];
  aspectRatio?: string;
  enlarge?: boolean;
  href?: string;
  className?: string;
  autoAdvanceToVideoMs?: number;
}

const isVideoSlide = (src: string) => src.endsWith(".mp4") || src.endsWith(".webm");

export const Carousel: React.FC<CarouselProps> = ({
  items,
  aspectRatio = "16 / 9",
  enlarge = true,
  href,
  className = "",
  autoAdvanceToVideoMs = 5000,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const autoAdvanceDoneRef = useRef(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    pointerId: number;
    locked: boolean;
  } | null>(null);
  const swipedRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastWheelSwitchRef = useRef(0);

  const itemCount = items?.length ?? 0;
  const shouldAutoAdvanceToVideo =
    autoAdvanceToVideoMs > 0 &&
    itemCount >= 2 &&
    !isVideoSlide(items[0].slide) &&
    isVideoSlide(items[1].slide);

  const goPrev = useCallback(() => {
    if (itemCount <= 1) return;
    autoAdvanceDoneRef.current = true;
    setActiveIndex((cur) => (cur === 0 ? itemCount - 1 : cur - 1));
  }, [itemCount]);

  const goNext = useCallback(() => {
    if (itemCount <= 1) return;
    autoAdvanceDoneRef.current = true;
    setActiveIndex((cur) => (cur === itemCount - 1 ? 0 : cur + 1));
  }, [itemCount]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !shouldAutoAdvanceToVideo) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldAutoAdvanceToVideo]);

  useEffect(() => {
    if (
      !shouldAutoAdvanceToVideo ||
      autoAdvanceDoneRef.current ||
      !isInView ||
      activeIndex !== 0
    ) {
      return;
    }

    const timer = setTimeout(() => {
      autoAdvanceDoneRef.current = true;
      setActiveIndex(1);
    }, autoAdvanceToVideoMs);

    return () => clearTimeout(timer);
  }, [shouldAutoAdvanceToVideo, isInView, activeIndex, autoAdvanceToVideoMs]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || itemCount <= 1) return;

    const onWheel = (e: WheelEvent) => {
      if (e.target instanceof Element && e.target.closest('[role="dialog"]')) {
        return;
      }
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) <= 4) {
        return;
      }

      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelSwitchRef.current < 400) {
        wheelAccumRef.current = 0;
        return;
      }

      wheelAccumRef.current += e.deltaX;

      if (wheelResetTimerRef.current) {
        clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 150);

      if (Math.abs(wheelAccumRef.current) >= 45) {
        if (wheelAccumRef.current > 0) {
          goNext();
        } else {
          goPrev();
        }
        lastWheelSwitchRef.current = now;
        wheelAccumRef.current = 0;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      if (wheelResetTimerRef.current) {
        clearTimeout(wheelResetTimerRef.current);
        wheelResetTimerRef.current = null;
      }
    };
  }, [itemCount, goNext, goPrev]);

  if (itemCount === 0) return null;

  const finishDrag = (
    dx: number,
    locked: boolean,
    target?: HTMLElement,
    pointerId?: number,
  ) => {
    if (target && pointerId !== undefined) {
      try {
        if (target.hasPointerCapture(pointerId)) {
          target.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore release errors if pointer capture is no longer active
      }
    }
    if (locked && Math.abs(dx) >= 40) {
      swipedRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    dragStartRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    goPrev();
  };

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    goNext();
  };

  const track = (
    <div
      style={{ transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))` }}
      className={`flex w-full ${
        isDragging ? "transition-none" : "transition-transform duration-300 ease-out"
      }`}
    >
      {items.map((item, idx) => (
        <div key={`${item.slide}-${idx}`} className="w-full shrink-0">
          <Media
            src={item.slide}
            alt={item.alt ?? `Slide ${idx + 1}`}
            aspectRatio={aspectRatio}
            enlarge={enlarge}
            priority={idx <= 1}
            active={idx === activeIndex}
            className="w-full"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        if (itemCount <= 1) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (
          e.target instanceof Element &&
          e.target.closest('button, [role="dialog"]')
        ) {
          return;
        }
        dragStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          pointerId: e.pointerId,
          locked: false,
        };
        swipedRef.current = false;
      }}
      onPointerMove={(e) => {
        const start = dragStartRef.current;
        if (!start || start.pointerId !== e.pointerId) return;

        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;

        if (!start.locked) {
          if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
            if (Math.abs(dy) > Math.abs(dx)) {
              dragStartRef.current = null;
              return;
            }
            start.locked = true;
            setIsDragging(true);
            if (e.pointerType === "mouse") {
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // Ignore pointer capture errors
              }
            }
          } else {
            return;
          }
        }

        setDragOffset(dx);
      }}
      onPointerUp={(e) => {
        const start = dragStartRef.current;
        if (!start || start.pointerId !== e.pointerId) return;
        finishDrag(e.clientX - start.x, start.locked, e.currentTarget, e.pointerId);
      }}
      onPointerCancel={() => {
        dragStartRef.current = null;
        setIsDragging(false);
        setDragOffset(0);
      }}
      onClickCapture={(e) => {
        if (swipedRef.current) {
          e.preventDefault();
          e.stopPropagation();
          swipedRef.current = false;
        }
      }}
      className={`group/carousel relative w-full overflow-hidden rounded-2xl ${
        itemCount > 1 ? "touch-pan-y overscroll-x-contain select-none" : ""
      } ${className}`.trim()}
    >
      {href && !enlarge ? (
        <Link href={href} draggable={false} className="block w-full">
          {track}
        </Link>
      ) : (
        track
      )}

      {itemCount > 1 && (
        <>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover/carousel:opacity-100 hover:bg-white/25 hover:text-white"
          >
            <Icon name="chevronLeft" size="s" />
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover/carousel:opacity-100 hover:bg-white/25 hover:text-white"
          >
            <Icon name="chevronRight" size="s" />
          </button>
          <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur-md border border-white/10">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  autoAdvanceDoneRef.current = true;
                  setActiveIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? "w-5 bg-brand" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
