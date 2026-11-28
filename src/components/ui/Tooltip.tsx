import { useState, useRef, type ReactNode, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';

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
  children: ReactNode | ((isOpen: boolean) => ReactNode);
}

const GAP = 12;

export function Tooltip({
  children,
  content,
  position = HorizontalPosition.Right,
}: Readonly<TooltipProps>) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const posKey = String(position).toLowerCase();

  const handleMouseEnter = (e?: MouseEvent<HTMLDivElement>) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }

    if (e && !coords) {
      setCoords({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseLeave = () => {
    leaveTimeoutRef.current = setTimeout(() => {
      setCoords(null);
    }, 150);
  };

  const getTransform = (): string => {
    switch (posKey) {
      case 'top':
        return 'translate(-50%, -100%)';
      case 'bottom':
        return 'translate(-50%, 0)';
      case 'left':
        return 'translate(-100%, -50%)';
      case 'right':
      default:
        return 'translate(0, -50%)';
    }
  };

  const getOffset = (): { top: number; left: number } => {
    if (!coords) return { top: 0, left: 0 };

    switch (posKey) {
      case 'top':
        return { top: coords.y - GAP, left: coords.x };
      case 'bottom':
        return { top: coords.y + GAP, left: coords.x };
      case 'left':
        return { top: coords.y, left: coords.x - GAP };
      case 'right':
      default:
        return { top: coords.y, left: coords.x + GAP };
    }
  };

  const currentOffset = getOffset();

  return (
    <div
      className="inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {typeof children === 'function' ? children(!!coords) : children}

      {coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed z-10 pointer-events-auto bg-primary text-main p-5 rounded-[5px] text-sm"
            style={{
              top: `${currentOffset.top}px`,
              left: `${currentOffset.left}px`,
              transform: getTransform(),
            }}
            onMouseEnter={() => handleMouseEnter()}
            onMouseLeave={handleMouseLeave}
          >
            {content}
          </div>,
          document.body
        )}
    </div>
  );
}