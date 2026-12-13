import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import clsx from 'clsx';
import { CarouselDots } from './CarouselDots';
import { CarouselNavArrows } from './CarouselNavArrows';
import { CarouselItem } from './CarouselItem';

function isAtLeast(breakpoint: 'md' | 'lg'): boolean {
  const width = getComputedStyle(document.documentElement).getPropertyValue(`--breakpoint-${breakpoint}`);
  return globalThis.matchMedia(`(min-width: ${width.trim()})`).matches;
}

function getViewportMax(): number {
  if (!isAtLeast('md')) return 1;
  if (!isAtLeast('lg')) return 2;
  return Infinity;
}

function useViewportMaxVisible(): number {
  const [max, setMax] = useState<number>(getViewportMax);

  useEffect(() => {
    const update = () => setMax(getViewportMax());
    globalThis.addEventListener('resize', update);
    return () => globalThis.removeEventListener('resize', update);
  }, []);

  return max;
}

interface CarouselProps {
  pictures: string[];
  visibleAmount?: number;
  dotsEnabled?: boolean;
  arrowsEnabled?: boolean;
  swipeEnabled?: boolean;
  loopEnabled?: boolean;
  loopDuration?: number; // in milliseconds
}

export function Carousel({
  pictures,
  visibleAmount = 4,
  dotsEnabled = true,
  arrowsEnabled = false,
  swipeEnabled = true,
  loopEnabled = true,
  loopDuration = 2000,
}: Readonly<CarouselProps>) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const trackRef = useRef<HTMLUListElement>(null);
  const { ref, inView } = useInView({ threshold: 0.5 });

  const viewportMax = useViewportMaxVisible();
  const amount = Math.min(visibleAmount, viewportMax, pictures.length);
  const totalOriginal = pictures.length;
  const maxStartIndex = Math.max(0, totalOriginal - amount);
  const extendedPictures = [...pictures, ...pictures.slice(0, amount)];
  const baseTranslatePercent = -(currentIndex * 100 / amount);
  const totalPages = Math.ceil(maxStartIndex / amount) + 1;
  const paginationStartIndexes = Array.from(
    new Set(
      Array.from({ length: totalPages }, (_, i) => Math.min(i * amount, maxStartIndex))
    )
  );

  function goToNext() {
    if (!isTransitioning) setIsTransitioning(true);

    const nextStop = paginationStartIndexes.find((stop) => stop > currentIndex);

    if (nextStop !== undefined) setCurrentIndex(nextStop);
    else if (currentIndex < totalOriginal) setCurrentIndex(totalOriginal);
    else setCurrentIndex(amount);
  }

  function goToPrev() {
    if (!isTransitioning) setIsTransitioning(true);

    if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(totalOriginal);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(maxStartIndex);
        });
      });
    } else {
      const prevStop = [...paginationStartIndexes].reverse().find((stop) => stop < currentIndex);
      setCurrentIndex(prevStop ?? 0);
    }
  }

  function goToSlide(index: number) {
    if (!isTransitioning) setIsTransitioning(true);
    setCurrentIndex(Math.min(index, maxStartIndex));
  }

  function handleTransitionEnd() {
    if (currentIndex >= totalOriginal) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  }

  function handleStart(clientX: number) {
    if (!swipeEnabled) return;
    setTouchStartX(clientX);
    setIsDragging(true);
    setIsTransitioning(false);
  }

  function handleMove(clientX: number) {
    if (!isDragging || touchStartX === null) return;
    setDragOffset(clientX - touchStartX);
  }

  function handleEnd() {
    if (!isDragging) return;

    const threshold = 50;
    if (dragOffset < -threshold) goToNext();
    else if (dragOffset > threshold) goToPrev();
    else setIsTransitioning(true);

    setIsDragging(false);
    setTouchStartX(null);
    setDragOffset(0);
  }

  useEffect(() => {
    setIsTransitioning(false);
    setCurrentIndex(0);
  }, [amount]);

  useEffect(() => {
    if (!loopEnabled || !inView || isDragging || isHovered || totalOriginal <= amount) {
      return;
    }

    const interval = setInterval(goToNext, loopDuration);
    return () => clearInterval(interval);
  }, [inView, isDragging, isHovered]);

  return (
    <div
      className="relative overflow-hidden w-full select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      ref={ref}
    >
      <ul
        ref={trackRef}
        className={clsx('flex cursor-grab active:cursor-grabbing touch-pan-y', {
          'transition-transform duration-500 ease-in-out': isTransitioning && !isDragging,
        })}
        style={{
          transform: `translateX(calc(${baseTranslatePercent}% + ${dragOffset}px))`,
        }}
        onTransitionEnd={handleTransitionEnd}
        onPointerDown={(e) => handleStart(e.clientX)}
        onPointerMove={(e) => handleMove(e.clientX)}
        onPointerUp={handleEnd}
        onPointerCancel={handleEnd}
        onPointerLeave={handleEnd}
      >
        {extendedPictures.map((src, index) => (
          <CarouselItem
            key={`${src}-${index}`}
            src={src}
            style={{ flexBasis: `${100 / amount}%` }}
          />
        ))}
      </ul>

      {arrowsEnabled && (
        <CarouselNavArrows
          pagesAmount={totalPages}
          goToPrev={goToPrev}
          goToNext={goToNext}
        />
      )}

      {dotsEnabled && (
        <CarouselDots
          paginationStartIndexes={paginationStartIndexes}
          currentIndex={currentIndex}
          itemsAmount={totalOriginal}
          goToSlide={goToSlide}
        />
      )}
    </div>
  );
}
