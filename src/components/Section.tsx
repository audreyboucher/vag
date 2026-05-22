import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface SectionProps extends DetailedHTMLProps<
  HTMLAttributes<HTMLTableSectionElement>,
  HTMLTableSectionElement
> {
  anchor?: string;
  containerClassName?: string;
}

export function Section({
  anchor,
  children,
  className,
  containerClassName,
  ...props
}: Readonly<SectionProps>) {
  return (
    <section
      id={anchor}
      className={clsx(
        'flex flex-col items-center min-h-screen h-fit px-5 first:pt-header',
        className,
      )}
      {...props}
    >
      <div
        className={clsx(
          'flex-1 max-w-desktop w-full min-h-fit',
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
