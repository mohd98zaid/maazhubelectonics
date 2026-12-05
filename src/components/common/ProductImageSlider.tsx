import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProductImageSliderProps {
  images: string[];
  alt: string;
  className?: string;
}

const FALLBACK_IMAGE = './images/products/angle-detail.svg';

/**
 * Interactive multi-image slider supporting swipe/drag, prev/next buttons,
 * keyboard arrows, and thumbnail selection.
 */
export function ProductImageSlider({
  images,
  alt,
  className,
}: ProductImageSliderProps) {
  const slideImages = images.length > 0 ? images : [FALLBACK_IMAGE];
  const hasMultiple = slideImages.length > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);

  const safeIndex = Math.min(activeIndex, slideImages.length - 1);

  const goToIndex = (nextIndex: number) => {
    const total = slideImages.length;
    const wrapped = ((nextIndex % total) + total) % total;
    setActiveIndex(wrapped);
    const track = trackRef.current;
    if (track) {
      track.scrollTo({
        left: wrapped * track.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(slideImages.length - 1, next));
    if (clamped !== safeIndex) {
      setActiveIndex(clamped);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || event.pointerType !== 'mouse') return;
    dragStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || event.pointerType !== 'mouse') return;
    if (dragStartXRef.current === null) return;
    const deltaX = event.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(deltaX) >= 36) {
      goToIndex(safeIndex + (deltaX < 0 ? 1 : -1));
    }
  };

  const handlePointerCancel = () => {
    dragStartXRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToIndex(safeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToIndex(safeIndex + 1);
    }
  };

  return (
    <div
      className={cn('space-y-3', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${alt} gallery`}
      onKeyDown={handleKeyDown}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-border bg-surface-raised">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          tabIndex={hasMultiple ? 0 : undefined}
          aria-label={
            hasMultiple
              ? `${alt} slider (${safeIndex + 1} of ${slideImages.length}), use arrow keys or swipe`
              : undefined
          }
          className={cn(
            'flex size-full snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-card [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            hasMultiple && 'cursor-grab active:cursor-grabbing',
          )}
        >
          {slideImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="size-full shrink-0 snap-center snap-always"
            >
              <img
                src={src}
                alt={hasMultiple ? `${alt} — view ${index + 1}` : alt}
                draggable={false}
                className="size-full select-none object-cover"
              />
            </div>
          ))}
        </div>

        {hasMultiple ? (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 right-2.5 rounded-pill border border-border bg-bg/85 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-text-primary backdrop-blur-xs"
            >
              {safeIndex + 1} / {slideImages.length}
            </span>

            <button
              type="button"
              onClick={() => goToIndex(safeIndex - 1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-2.5 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-pill border border-border bg-bg/80 text-text-primary backdrop-blur-xs transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
            >
              <ChevronLeft className="size-5 sm:size-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToIndex(safeIndex + 1)}
              aria-label="Next image"
              className="absolute top-1/2 right-2.5 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-pill border border-border bg-bg/80 text-text-primary backdrop-blur-xs transition-colors hover:border-lime hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-9"
            >
              <ChevronRight className="size-5 sm:size-4" aria-hidden="true" />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-pill border border-border bg-bg/80 px-2.5 py-1.5 backdrop-blur-xs"
            >
              {slideImages.map((src, index) => (
                <span
                  key={`dot-${src}-${index}`}
                  className={cn(
                    'h-1.5 rounded-pill transition-all',
                    index === safeIndex ? 'w-4 bg-lime' : 'w-1.5 bg-text-muted',
                  )}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Product image thumbnails"
        >
          {slideImages.map((src, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={`thumb-${src}-${index}`}
                type="button"
                onClick={() => goToIndex(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={isSelected}
                className={cn(
                  'size-12 overflow-hidden rounded-input border-2 bg-surface-raised transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isSelected
                    ? 'border-lime'
                    : 'border-border hover:border-text-muted',
                )}
              >
                <img
                  src={src}
                  alt={`${alt} thumbnail ${index + 1}`}
                  draggable={false}
                  className="size-full select-none object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
