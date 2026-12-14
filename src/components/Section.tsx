import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export enum Variant {
  DARK = 'dark',
  LIGHT = 'light',
  HIGHLIGHT = 'highlight',
  COVER = 'cover',
}

interface SectionProps extends DetailedHTMLProps<
  HTMLAttributes<HTMLTableSectionElement>,
  HTMLTableSectionElement
> {
  variant?: Variant;
  anchor?: string;
  containerClassName?: string;
}

export function Section({
  anchor,
  children,
  className,
  containerClassName,
  variant = Variant.DARK,
  ...props
}: Readonly<SectionProps>) {
  return (
    <section
      id={anchor}
      tabIndex={anchor ? -1 : undefined}
      className={clsx(
        'flex flex-col items-center lg:min-h-screen px-6.25 lg:px-10 first:mt-header focus:outline-none',
        {
          'bg-main': variant === Variant.DARK,
          'bg-secondary': variant === Variant.LIGHT,
          'bg-highlight': variant === Variant.HIGHLIGHT,
        },
        className,
      )}
      {...props}
    >
      <div
        className={clsx(
          'flex flex-col justify-center flex-1 max-w-desktop w-full',
          { 'py-17.5 lg:py-25': variant !== Variant.COVER },
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
