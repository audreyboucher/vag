import {
  useEffect,
  useRef,
  type MouseEvent,
  type MouseEventHandler,
  type KeyboardEvent,
  type KeyboardEventHandler,
} from 'react';
import { useLocation, useNavigate } from '@tanstack/react-router';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { clsx } from 'clsx';
import { handleAnchorClick } from '@/utils/scroll';
import { Tag } from '@/components/ui/Tag';
import { Nav } from './Nav';

interface BaseItem {
  name: string;
  isNested?: boolean;
}

interface AnchorItem extends BaseItem {
  anchor: string;
}

interface UnavailableItem extends BaseItem {
  available: false;
}

interface SubMenuItem extends BaseItem {
  subMenu: (AnchorItem | UnavailableItem)[];
}

export type Item = AnchorItem | UnavailableItem | SubMenuItem;

interface NavItemProps {
  item: Item;
}

export function NavItem({ item }: Readonly<NavItemProps>) {
  const { name, isNested = false } = item;
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const ref = useRef<null | (() => void)>(null);

  useEffect(() => {
    ref.current?.();
  }, []);

  const handleAnchorNavigation = (event: MouseEvent | KeyboardEvent) => {
    if (
      event.type === 'keydown' &&
      !['Enter', ' '].includes((event as KeyboardEvent).key)
    ) return;

    if ('anchor' in item) {
      handleAnchorClick({
        event: event as MouseEvent<HTMLAnchorElement> | KeyboardEvent<HTMLAnchorElement>,
        pathname,
        anchor: item.anchor,
        ref,
        navigate,
      });
    }
  };

  return (
    <li className="flex items-center h-full text-nowrap">
      {'anchor' in item && (
        <a
          href={`#${item.anchor}`}
          onClick={handleAnchorNavigation as MouseEventHandler}
          onKeyDown={handleAnchorNavigation as KeyboardEventHandler}
          className={clsx(
            'transition-colors duration-300',
            isNested
              ? 'text-nav-sub hover:text-primary-light p-1'
              : 'text-nav uppercase hover:text-primary',
            pathname === '/' && hash === item.anchor
              ? {
                  'text-primary': !isNested,
                  'text-primary-light': isNested,
                }
              : 'text-text',
          )}
        >
          {name}
        </a>
      )}
      {'available' in item && !item.available && (
        <span
          className={clsx(
            'flex items-center gap-2 cursor-not-allowed',
            isNested ? 'text-nav-sub p-1' : 'text-nav uppercase',
          )}
        >
          <span className="text-disabled opacity-80">{name}</span>
          <Tag text="Bientôt" />
        </span>
      )}
      {'subMenu' in item && (
        <div className="relative h-full flex flex-col justify-center gap-1 group">
          <span className="flex items-center gap-1 text-nav uppercase cursor-pointer group-hover:text-primary">
            {name}
            <span className="inline-block transition-transform duration-300 group-hover:rotate-180 origin-center">
              <ExpandMoreRounded fontSize="small" className="text-inherit" />
            </span>
          </span>
          <Nav items={item.subMenu} isNested />
        </div>
      )}
    </li>
  );
}
