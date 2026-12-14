import { useEffect, useRef, type MouseEvent, type RefObject } from 'react';
import { useLocation, useNavigate, type UseNavigateResult } from '@tanstack/react-router';
import { ANCHORS } from '@/components/Header';
import { prefersReducedMotion } from '@/utils/motion';

export function getHashId(hash?: string): string {
  if (!hash) return '';
  return hash.startsWith('#') ? hash.slice(1) : hash;
}

// Hash already reflects the scroll position, so it must not trigger another scroll
let spyHash = '';

export function markSpyHash(hash: string) {
  spyHash = hash;
}

export function isSpyHash(hash?: string): boolean {
  return !!hash && getHashId(hash) === spyHash;
}

function getHashElement(hash?: string): HTMLElement | null {
  const id = getHashId(hash);
  if (!id) return null;
  return document.getElementById(id);
}

function scroll(hash?: string): boolean {
  const el = getHashElement(hash);
  if (!el) return false;

  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  return true;
}

function focusSection(hash?: string) {
  getHashElement(hash)?.focus({ preventScroll: true });
}

export function tryScroll(hash: string, attempts: number = 0): number | void {
  const maxAttempts = 12;
  const target = getHashElement(hash);

  if (!hash || target) {
    if (target && Math.abs(target.getBoundingClientRect().top) < 2) return;
    scroll(hash);
    return;
  }

  if (attempts >= maxAttempts) return;

  return globalThis.requestAnimationFrame(() => tryScroll(hash, attempts + 1));
}

export function waitForScrollEnd(onDone: () => void): () => void {
  let timeoutId: number | null = null;
  let frameId: number | null = null;
  let settled = false;

  const finish = () => {
    if (settled) return;
    settled = true;
    cleanup();
    onDone();
  };

  const onScrollEnd = () => finish();

  const cleanup = () => {
    if (timeoutId !== null) globalThis.clearTimeout(timeoutId);
    if (frameId !== null) globalThis.cancelAnimationFrame(frameId);
    if ('onscrollend' in globalThis) {
      globalThis.removeEventListener('scrollend', onScrollEnd);
    }
  };

  timeoutId = globalThis.setTimeout(finish, 1200);

  if ('onscrollend' in globalThis) {
    globalThis.addEventListener('scrollend', onScrollEnd, { once: true });
    return cleanup;
  }

  let lastY = globalThis.scrollY;
  let stillFrames = 0;

  const checkIfSettled = () => {
    const currentY = globalThis.scrollY;

    if (Math.abs(currentY - lastY) < 1) {
      stillFrames += 1;
    } else {
      stillFrames = 0;
      lastY = currentY;
    }

    if (stillFrames >= 6) {
      finish();
      return;
    }

    frameId = globalThis.requestAnimationFrame(checkIfSettled);
  };

  frameId = globalThis.requestAnimationFrame(checkIfSettled);
  return cleanup;
}

function scrollAndWait(hash: string, onDone: () => void): (() => void) | null {
  if (!scroll(hash)) return null;
  return waitForScrollEnd(onDone);
}

export function useAnchorClick() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const ref = useRef<null | (() => void)>(null);

  useEffect(() => () => ref.current?.(), []);

  return (event: MouseEvent<HTMLAnchorElement>, anchor: string) => {
    handleAnchorClick({ event, anchor, pathname, ref, navigate });
  };
}

function handleAnchorClick({
  event,
  anchor,
  pathname,
  ref,
  navigate,
}: {
  event: MouseEvent<HTMLAnchorElement>;
  anchor: string;
  pathname: string;
  ref: RefObject<null | (() => void)>;
  navigate: UseNavigateResult<string>;
}) {
  event.preventDefault();

  if (pathname === '/') {
    ref.current?.();
    ref.current = scrollAndWait(anchor, () => {
      focusSection(anchor);
      markSpyHash(anchor);
      void navigate({ to: '/', hash: anchor, replace: true, resetScroll: false });
    });
    return;
  }

  spyHash = '';
  void navigate({ to: '/', hash: anchor, resetScroll: false });
}

export function getSectionInView() {
  for (const anchor of ANCHORS) {
    const el = document.getElementById(anchor);

    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 80 && rect.bottom > 80) {
        return anchor;
      }
    }
  }

  return null;
}
