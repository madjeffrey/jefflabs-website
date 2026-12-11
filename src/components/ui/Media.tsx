"use client";

import React, { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export interface MediaProps {
  src: string;
  alt?: string;
  aspectRatio?: string;
  enlarge?: boolean;
  priority?: boolean;
  active?: boolean;
  sizes?: string;
  className?: string;
  caption?: string;
}

function isLandscapeAspect(aspectRatio?: string): boolean {
  if (!aspectRatio) return false;
  const parts = aspectRatio.split("/").map((part) => Number(part.trim()));
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return parts[0] / parts[1] > 1.05;
  }
  const numeric = Number(aspectRatio);
  return Number.isFinite(numeric) && numeric > 1.05;
}

export const Media: React.FC<MediaProps> = ({
  src,
  alt = "",
  aspectRatio,
  enlarge = false,
  priority = false,
  active = true,
  className = "",
  caption,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPortraitMedia, setIsPortraitMedia] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVideo = src.endsWith(".mp4") || src.endsWith(".webm");
  const landscapeBox = isLandscapeAspect(aspectRatio);

  useEffect(() => {
    setIsPortraitMedia(false);
    if (isVideo) {
      const v = videoRef.current;
      if (v && v.videoWidth > 0 && v.videoHeight > 0) {
        setIsPortraitMedia(v.videoHeight > v.videoWidth);
      }
    } else {
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        setIsPortraitMedia(img.naturalHeight > img.naturalWidth);
      }
    }
  }, [src, isVideo]);

  useEffect(() => {
    if (!isVideo) return;
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, isVideo]);

  const useContain = landscapeBox && isPortraitMedia;

  return (
    <>
      <figure
        onClick={() => enlarge && setIsOpen(true)}
        style={aspectRatio ? { aspectRatio } : undefined}
        className={`group relative overflow-hidden rounded-2xl border border-border ${
          useContain ? "bg-page" : "bg-surface-elevated"
        } ${enlarge ? "cursor-zoom-in" : ""} ${className}`.trim()}
      >
        {isVideo ? (
          <video
            ref={videoRef}
            src={src}
            autoPlay={active}
            loop
            muted
            playsInline
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              if (v.videoWidth > 0 && v.videoHeight > 0) {
                setIsPortraitMedia(v.videoHeight > v.videoWidth);
              }
            }}
            className={`h-full w-full ${useContain ? "object-contain" : "object-cover"}`}
          />
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                setIsPortraitMedia(img.naturalHeight > img.naturalWidth);
              }
            }}
            className={`h-full w-full ${useContain ? "object-contain" : "object-cover"}`}
          />
        )}
        {caption && (
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {caption}
          </figcaption>
        )}
      </figure>

      {enlarge && isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close preview"
            className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/50 p-2.5 text-white hover:bg-white/20 transition-colors"
          >
            <Icon name="close" size="m" />
          </button>
          {isVideo ? (
            <video
              src={src}
              controls
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl cursor-default"
            />
          ) : (
            <img
              src={src}
              alt={alt}
              className="max-h-[90vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            />
          )}
        </div>
      )}
    </>
  );
};
