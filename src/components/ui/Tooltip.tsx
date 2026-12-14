import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import clsx from 'clsx';
import { useDismiss } from '@/utils/useDismiss';

export enum VerticalPosition {
  Top = 'top',
  Bottom = 'bottom',
}

export enum HorizontalPosition {
  Left = 'left',
  Right = 'right',
}

export interface TooltipProps {
  position?: VerticalPosition | HorizontalPosition | 'top' | 'bottom' | 'left' | 'right';
  content: ReactNode;
  children: ReactNode;
}

const POSITION_CLASSES: Record<string, string> = {
  top: 'lg:bottom-full lg:left-1/2 lg:-translate-x-1/2 lg:mb-3',
  bottom: 'lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:mt-3',
  left: 'lg:right-full lg:top-1/2 lg:-translate-y-1/2 lg:mr-3',
  right: 'lg:left-full lg:top-1/2 lg:-translate-y-1/2 lg:ml-3',
};

export function Tooltip({
  children,
  content,
  position = HorizontalPosition.Right,
}: Readonly<TooltipProps>) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  const posKey = String(position).toLowerCase();
  const close = useCallback(() => setIsOpen(false), []);

  useDismiss(wrapperRef, isOpen, close, { focusRef: buttonRef });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const cancelLeave = () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
        leaveTimeoutRef.current = null;
      }
    };
    const handleMouseEnter = () => {
      cancelLeave();
      setIsOpen(true);
    };
    const handleMouseLeave = () => {
      cancelLeave();
      leaveTimeoutRef.current = setTimeout(() => setIsOpen(false), 150);
    };

    wrapper.addEventListener('mouseenter', handleMouseEnter);
    wrapper.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelLeave();
      wrapper.removeEventListener('mouseenter', handleMouseEnter);
      wrapper.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? id : undefined}
        // detail === 0 means keyboard activation: toggle; pointer clicks keep it open
        onClick={(event) => setIsOpen(event.detail === 0 ? (open: boolean) => !open : true)}
        className="cursor-help text-left"
      >
        {children}
      </button>

      {isOpen && (
        <div
          id={id}
          className={clsx(
            'absolute z-20 w-max max-w-[min(18rem,80vw)] bg-primary text-main p-5 rounded-[5px] text-sm',
            'not-lg:top-full not-lg:left-0 not-lg:mt-2',
            POSITION_CLASSES[posKey] ?? POSITION_CLASSES.right,
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
