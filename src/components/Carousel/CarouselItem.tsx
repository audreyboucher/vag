import type { DetailedHTMLProps, LiHTMLAttributes } from 'react';
import clsx from 'clsx';

interface CarouselItemProps extends DetailedHTMLProps<LiHTMLAttributes<HTMLLIElement>, HTMLLIElement> {
  src: string;
  alt?: string;
}

export function CarouselItem({ src, alt = '', className, ...props }: Readonly<CarouselItemProps>) {
  return (
    <li className={clsx('grow-0 shrink-0 px-1 box-border', className)} {...props}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="w-full h-full aspect-5/4 object-cover select-none"
      />
    </li>
  );
}
