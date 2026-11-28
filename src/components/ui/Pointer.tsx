import clsx from 'clsx';

interface PointerProps {
  className?: string;
}

export function Pointer({ className }: Readonly<PointerProps>) {
  return (
    <div
      className={
        clsx(
          'relative w-5 h-5 bg-text rounded-full',
          'before:absolute before:inset-0 before:m-auto before:rounded-full before:border-2 before:border-text before:origin-center', 'before:animate-ping before:[animation-duration:1.5s]',
          className,
        )
      }
    />
  );
}
