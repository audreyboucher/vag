import { useEffect, type RefObject } from 'react';

interface Options {
  closeOnMouseLeave?: boolean;
  focusRef?: RefObject<HTMLElement | null>;
}

// Dismisses a disclosure on Escape, outside pointer press or focus leaving the container.
export function useDismiss(
  containerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void,
  { closeOnMouseLeave = false, focusRef }: Options = {},
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!isOpen || !container) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (container.contains(document.activeElement)) focusRef?.current?.focus();
      onClose();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!container.contains(event.target as Node)) onClose();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!container.contains(event.relatedTarget as Node | null)) onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('focusout', onFocusOut);
    if (closeOnMouseLeave) container.addEventListener('mouseleave', onClose);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('focusout', onFocusOut);
      container.removeEventListener('mouseleave', onClose);
    };
  }, [containerRef, isOpen, onClose, closeOnMouseLeave, focusRef]);
}
