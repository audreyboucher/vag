import { clsx } from 'clsx';
import { NavItem, type Item } from '@/components/Nav/NavItem';

interface NavProps {
  items: Item[];
  isNested?: boolean;
}

export function Nav({ items, isNested = false }: Readonly<NavProps>) {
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
