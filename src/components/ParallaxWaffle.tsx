import { useMemo, useEffect, useState, forwardRef, useRef, useImperativeHandle } from 'react';
import WAFFLE from '@/assets/images/illustration/ingredients/waffle.png';
import SHADOW from '@/assets/images/illustration/ingredients/shadow.png';

export const ParallaxWaffle = forwardRef(function ParallaxWaffle(_, ref) {
  const [randomValue, setRandomValue] = useState<number>(0);
  const internalParentRef = useRef<HTMLElement | null>(null);

  useImperativeHandle(ref, () => internalParentRef.current as HTMLElement);
  const parentNode = internalParentRef.current;

  const randomShadowOffset = useMemo(() => ({
    x: Math.floor(Math.random() * 25),
    y: Math.floor(Math.random() * 25),
  }), [randomValue]);

  useEffect(() => {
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
  }, [parentNode]);

  return (
    <figure ref={internalParentRef} className="relative overflow-hidden">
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