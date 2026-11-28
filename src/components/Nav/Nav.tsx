import { useEffect, useRef } from 'react';
import {
  useNavigate,
  useLocation,
} from '@tanstack/react-router';
import { clsx } from 'clsx';
import { getSectionInView, markSpyHash } from '@/utils/scroll';
import { NavItem, type Item } from '@/components/Nav/NavItem';

interface NavProps {
  items: Item[];
  isNested?: boolean;
}

export function Nav({ items, isNested = false }: Readonly<NavProps>) {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const lastAnchor = useRef(hash?.replace('#', '') ?? '');

  useEffect(() => {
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
  }, [navigate]);

  return (
    <nav
      className={clsx(
        'flex items-center',
        isNested
          ? 'absolute top-full opacity-0 hidden group-hover:opacity-100 group-hover:block'
          : 'h-full',
      )}
    >
      <ul
        className={clsx(
          'flex bg-header',
          isNested ? 'flex-col p-2 gap-1' : 'h-full items-center gap-5',
        )}
      >
        {items.map((item) => (
          <NavItem item={{ ...item, isNested }} key={item.name} />
        ))}
      </ul>
    </nav>
  );
}
