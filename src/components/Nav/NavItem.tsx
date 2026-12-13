import type { MouseEvent } from 'react';
import { useLocation } from '@tanstack/react-router';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { clsx } from 'clsx';
import { useAnchorClick } from '@/utils/scroll';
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
  isDrawer?: boolean;
  onNavigate?: () => void;
}

export function NavItem({
  item,
  isDrawer = false,
  onNavigate,
}: Readonly<NavItemProps>) {
  const { name, isNested = false } = item;
  const { pathname, hash } = useLocation();
  const onAnchorClick = useAnchorClick();

  const handleAnchorNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if ('anchor' in item) {
      onNavigate?.();
      onAnchorClick(event, item.anchor);
    }
  };

  return (
    <li
      className={clsx('flex text-nowrap', {
        'items-center h-full': !isDrawer,
        'flex-col items-start': isDrawer,
      })}
    >
      {'anchor' in item && (
        <a
          href={`#${item.anchor}`}
          onClick={handleAnchorNavigation}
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
        <div
          className={clsx('flex flex-col gap-1', {
            'relative h-full justify-center group': !isDrawer,
          })}
        >
          <span
            className={clsx(
              'flex items-center gap-1 text-nav uppercase',
              !isDrawer && 'cursor-pointer group-hover:text-primary',
            )}
          >
            {name}
            {!isDrawer && (
              <span className="inline-block transition-transform duration-300 group-hover:rotate-180 origin-center">
                <ExpandMoreRounded fontSize="small" className="text-inherit" />
              </span>
            )}
          </span>
          <Nav
            items={item.subMenu}
            isNested
            isDrawer={isDrawer}
            onNavigate={onNavigate}
          />
        </div>
      )}
    </li>
  );
}
