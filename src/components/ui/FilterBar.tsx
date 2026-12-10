"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface FilterOption {
  tag: string;
  count: number;
}

interface FilterBarProps {
  options: FilterOption[];
  totalCount: number;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClear: () => void;
  ariaLabel: string;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  options,
  totalCount,
  selectedTags,
  onToggleTag,
  onClear,
  ariaLabel,
}) => {
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [scrollEdges, setScrollEdges] = useState({ left: false, right: false });
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateScrollEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setScrollEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right },
    );
  }, []);

  useEffect(() => {
    if (!pinnedOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPinnedOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [pinnedOpen]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollEdges();

    const observer = new ResizeObserver(updateScrollEdges);
    observer.observe(el);
    window.addEventListener("resize", updateScrollEdges);

    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const canScrollRight =
          e.deltaY > 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
        const canScrollLeft = e.deltaY < 0 && el.scrollLeft > 1;
        if (canScrollRight || canScrollLeft) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
          updateScrollEdges();
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollEdges);
      el.removeEventListener("wheel", onWheel);
    };
  }, [updateScrollEdges]);

  const items: FilterOption[] = [{ tag: "All", count: totalCount }, ...options];
  const hasSelection = selectedTags.length > 0;
  const summaryLabel =
    selectedTags.length === 0
      ? "Filter"
      : selectedTags.length === 1
        ? selectedTags[0]
        : `${selectedTags.length} filters`;
  const buttonAriaLabel = hasSelection
    ? `Filters: ${selectedTags.join(", ")}`
    : "Toggle filters";

  const maskImage =
    scrollEdges.left && scrollEdges.right
      ? "linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)"
      : scrollEdges.right
        ? "linear-gradient(to right, black calc(100% - 20px), transparent)"
        : scrollEdges.left
          ? "linear-gradient(to right, transparent, black 20px, black)"
          : undefined;

  const maskStyle: React.CSSProperties | undefined = maskImage
    ? { maskImage, WebkitMaskImage: maskImage }
    : undefined;

  return (
    <div className="flex w-full min-w-0 justify-end -mt-4">
      <div
        ref={containerRef}
        data-open={pinnedOpen}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setPinnedOpen(false);
            if (
              document.activeElement instanceof HTMLElement &&
              e.currentTarget.contains(document.activeElement)
            ) {
              document.activeElement.blur();
            }
          }
        }}
        className="group/filter inline-flex max-w-full min-w-0 items-center overflow-hidden rounded-full border border-transparent p-1 transition-all duration-300 ease-out hover:border-border hover:bg-surface/80 hover:backdrop-blur-md focus-within:border-border focus-within:bg-surface/80 focus-within:backdrop-blur-md data-[open=true]:border-border data-[open=true]:bg-surface/80 data-[open=true]:backdrop-blur-md"
      >
        <div
          onTransitionEnd={updateScrollEdges}
          className="pointer-events-none grid min-w-0 grid-cols-[minmax(0,0fr)] opacity-0 transition-[grid-template-columns,opacity] duration-300 ease-out group-hover/filter:pointer-events-auto group-hover/filter:grid-cols-[minmax(0,1fr)] group-hover/filter:opacity-100 group-focus-within/filter:pointer-events-auto group-focus-within/filter:grid-cols-[minmax(0,1fr)] group-focus-within/filter:opacity-100 group-data-[open=true]/filter:pointer-events-auto group-data-[open=true]/filter:grid-cols-[minmax(0,1fr)] group-data-[open=true]/filter:opacity-100"
        >
          <div
            ref={scrollRef}
            role="group"
            aria-label={ariaLabel}
            onScroll={updateScrollEdges}
            style={maskStyle}
            className="no-scrollbar flex min-w-0 items-center gap-1 overflow-x-auto overflow-y-hidden whitespace-nowrap pr-1.5 touch-pan-x overscroll-x-contain [-webkit-overflow-scrolling:touch]"
          >
            {items.map(({ tag, count }) => {
              const isActive =
                tag === "All" ? selectedTags.length === 0 : selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => {
                    if (tag === "All") {
                      onClear();
                      setPinnedOpen(false);
                      if (e.detail > 0) {
                        e.currentTarget.blur();
                      }
                    } else {
                      setPinnedOpen(true);
                      onToggleTag(tag);
                    }
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs sm:px-3.5 sm:py-1.5 sm:text-sm font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "border-border-strong bg-[var(--nav-active-bg)] text-fg"
                      : "border-transparent bg-transparent text-fg-muted hover:bg-neutral-alpha-weak hover:text-fg"
                  }`}
                >
                  <span>{tag}</span>
                  <span className="text-xs font-normal tabular-nums opacity-65">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          aria-expanded={pinnedOpen}
          aria-label={buttonAriaLabel}
          onClick={(e) => {
            setPinnedOpen((prev) => !prev);
            if (e.detail > 0) {
              e.currentTarget.blur();
            }
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors duration-200 hover:text-fg group-hover/filter:border-transparent group-focus-within/filter:border-transparent group-data-[open=true]/filter:border-transparent"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="h-3.5 w-3.5"
          >
            <path d="M2.5 4h11M4.5 8h7M6.5 12h3" />
          </svg>
          {hasSelection && (
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
          )}
          <span className="group-hover/filter:hidden sm:group-hover/filter:inline group-data-[open=true]/filter:hidden sm:group-data-[open=true]/filter:inline">
            {summaryLabel}
          </span>
        </button>
      </div>
    </div>
  );
};
