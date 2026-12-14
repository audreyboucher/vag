import { useMemo, useEffect, useState, forwardRef, useRef, useImperativeHandle } from 'react';
import clsx from 'clsx';
import { usePrefersReducedMotion } from '@/utils/motion';
import WAFFLE from '@/assets/images/illustration/ingredients/waffle.png';
import SHADOW from '@/assets/images/illustration/ingredients/shadow.png';

interface ParallaxWaffleProps {
  className?: string;
}

export const ParallaxWaffle = forwardRef(function ParallaxWaffle({ className }: Readonly<ParallaxWaffleProps>, ref) {
  const [randomValue, setRandomValue] = useState<number>(0);
  const internalParentRef = useRef<HTMLElement | null>(null);

  useImperativeHandle(ref, () => internalParentRef.current as HTMLElement);
  const parentNode = internalParentRef.current;
  const reducedMotion = usePrefersReducedMotion();

  const randomShadowOffset = useMemo(() => ({
    x: Math.floor(Math.random() * 25),
    y: Math.floor(Math.random() * 25),
  }), [randomValue]);

  useEffect(() => {
    if (reducedMotion) return;

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const handleChange = () => {
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          setRandomValue(Math.floor(Math.random() * 25));
          timeoutId = null;
        }, 100);
      }
    };

    globalThis.addEventListener('scroll', handleChange, { passive: true });
    parentNode?.addEventListener('mousemove', handleChange, { passive: true });

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      globalThis.removeEventListener('scroll', handleChange);
      parentNode?.removeEventListener('mousemove', handleChange);
    };
  }, [parentNode, reducedMotion]);

  return (
    <figure ref={internalParentRef} className={clsx("relative overflow-hidden", className)}>
      <img
        src={SHADOW}
        alt=""
        style={{
          transform: `translate3d(${randomShadowOffset.x}px, ${randomShadowOffset.y}px, 0px)`,
        }}
        className="absolute inset-0 z-0 scale-105 will-change-transform transition-transform duration-500 ease-out pointer-events-none"
      />
      <img src={WAFFLE} alt="" className="relative z-1" />
    </figure>
  );
});