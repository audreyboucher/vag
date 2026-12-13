import type { CSSProperties } from 'react';
import clsx from 'clsx';

export interface MenuItemProps {
  name: string;
  description?: string;
  cover: string;
  isFirst?: boolean;
  isLast?: boolean;
  className?: string;
}

export function MenuItem({
  name,
  description,
  cover,
  isFirst = false,
  isLast = false,
  className,
}: Readonly<MenuItemProps>) {
  return (
    <div
      className={clsx(
        'relative h-[calc(100svh-var(--spacing-header))] lg:h-screen basis-[88%] lg:basis-0 shrink-0 snap-start lg:snap-align-none group transition-all duration-500 lg:-mx-4 lg:hover:z-2',
        '[clip-path:var(--clip-sm)] lg:[clip-path:var(--clip)]',
        isFirst || isLast ? 'lg:flex-1 lg:hover:flex-[1.3]' : 'lg:flex-[1.3] lg:hover:flex-[1.6]',
        {
          'lg:ml-0': isFirst,
          'lg:mr-0': isLast,
          'ml-[-8%] lg:ml-[-10%]': !isFirst,
        },
        className,
      )}
      style={{
        '--clip': `polygon(${isFirst ? 0 : 25}% 0%, 100% 0%, ${isLast ? 100 : 75}% 100%, 0% 100%)`,
        '--clip-sm': `polygon(${isFirst ? 0 : 10}% 0%, 100% 0%, ${isLast ? 100 : 90}% 100%, 0% 100%)`,
      } as CSSProperties}
    >
      <figure className="absolute inset-0">
        <img
          src={cover}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </figure>

      <div className="lg:hidden absolute inset-x-0 bottom-0 p-6 pb-12 bg-linear-to-t from-main/80 to-transparent text-text text-center">
        <h3>{name}</h3>
        {description && (
          <p dangerouslySetInnerHTML={{ __html: description.replaceAll('\n', '<br />') }}></p>
        )}
      </div>

      <div className="absolute inset-0 w-62.5 h-62.5 m-auto p-2 flex-col justify-center items-center rounded-full bg-text/80 text-main text-center scale-75 hidden opacity-0 group-hover:flex group-hover:opacity-100 transition-opacity duration-500">
        <h3>{name}</h3>
        {description && (
          <p dangerouslySetInnerHTML={{ __html: description.replaceAll('\n', '<br />') }}></p>
        )}
      </div>
    </div>
  );
}
