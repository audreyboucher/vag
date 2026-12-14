import { useCallback, useId, useRef, useState, type MouseEvent } from 'react';
import { useLocation } from '@tanstack/react-router';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import { clsx } from 'clsx';
import { useAnchorClick } from '@/utils/scroll';
import { useDismiss } from '@/utils/useDismiss';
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
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIsOpen(false), []);
  const menuId = useId();

  useDismiss(groupRef, isOpen, close, { closeOnMouseLeave: true, focusRef: buttonRef });
  const isActive = 'anchor' in item && pathname === '/' && hash === item.anchor;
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
          aria-current={isActive ? 'location' : undefined}
          className={clsx(
            'transition-colors duration-300',
            isNested
              ? 'text-nav-sub hover:text-primary-light p-1'
              : 'text-nav uppercase hover:text-primary',
            isActive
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
          ref={groupRef}
          className={clsx('flex flex-col gap-1', {
            'relative h-full justify-center group': !isDrawer,
          })}
        >
          {isDrawer ? (
            <span className="flex items-center gap-1 text-nav uppercase">{name}</span>
          ) : (
            <button
              type="button"
              ref={buttonRef}
              aria-expanded={isOpen}
              aria-controls={menuId}
              onClick={() => setIsOpen((open) => !open)}
              className={clsx(
                'flex items-center gap-1 text-nav uppercase cursor-pointer group-hover:text-primary',
                { 'text-primary': isOpen },
              )}
            >
              {name}
              <span
                className={clsx(
                  'inline-block transition-transform duration-300 group-hover:rotate-180 origin-center',
                  { 'rotate-180': isOpen },
                )}
              >
                <ExpandMoreRounded fontSize="small" className="text-inherit" />
              </span>
            </button>
          )}
          <Nav
            id={menuId}
            isOpen={isOpen}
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
