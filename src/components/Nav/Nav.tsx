import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from '@tanstack/react-router';
import { clsx } from 'clsx';
import { getSectionInView, markSpyHash } from '@/utils/scroll';
import { NavItem, type Item } from '@/components/Nav/NavItem';

interface NavProps {
  items: Item[];
  id?: string;
  isOpen?: boolean;
  isNested?: boolean;
  isDrawer?: boolean;
  onNavigate?: () => void;
}

export function Nav({
  items,
  id,
  isOpen = false,
  isNested = false,
  isDrawer = false,
  onNavigate,
}: Readonly<NavProps>) {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const lastAnchor = useRef(hash?.replace('#', '') ?? '');

  useEffect(() => {
    // Only the header nav spies on scroll
    if (isNested || isDrawer) return;

    const onScroll = () => {
      const anchor = getSectionInView();

      if (anchor && anchor !== lastAnchor.current) {
        lastAnchor.current = anchor;
        markSpyHash(anchor);
        void navigate({ hash: anchor, replace: true, resetScroll: false });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, [navigate, isNested, isDrawer]);

  const isFloating = isNested && !isDrawer;
  const Container = isNested ? 'div' : 'nav';

  return (
    <Container
      id={id}
      aria-label={isNested ? undefined : 'Navigation principale'}
      className={clsx('items-center', {
        'hidden lg:flex': !isNested && !isDrawer,
        flex: isNested || isDrawer,
        'absolute top-full': isFloating,
        'block opacity-100': isFloating && isOpen,
        'hidden opacity-0 group-hover:opacity-100 group-hover:block':
          isFloating && !isOpen,
      })}
    >
      <ul
        className={clsx('flex bg-header', {
          'flex-col p-2 gap-1': isFloating,
          'flex-col gap-4': isDrawer && !isNested,
          'flex-col gap-2 pl-4': isDrawer && isNested,
          'h-full items-center gap-5': !isNested && !isDrawer,
        })}
      >
        {items.map((item) => (
          <NavItem
            item={{ ...item, isNested }}
            isDrawer={isDrawer}
            onNavigate={onNavigate}
            key={item.name}
          />
        ))}
      </ul>
    </Container>
  );
}
