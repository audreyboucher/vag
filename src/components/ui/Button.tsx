import {
  useEffect,
  useRef,
  type MouseEvent,
  type MouseEventHandler,
  type KeyboardEvent,
  type KeyboardEventHandler,
} from 'react';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { clsx } from 'clsx';
import { getHashId, handleAnchorClick } from '@/utils/scroll.ts';

type ButtonAsButtonProps = {
  variant?: 'primary' | 'secondary';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  href?: never;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonAsLinkProps = {
  variant?: 'primary' | 'secondary';
  href: string;
  target?: string;
  rel?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({
  variant,
  children,
  className,
  ...rest
}: Readonly<ButtonProps>) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const ref = useRef<null | (() => void)>(null);
  const props = {
    className: clsx(
      'gap-1 border-1 rounded-sm px-4 py-2 font-bold text-button uppercase transition-colors duration-200',
      variant === 'primary'
        ? 'bg-primary border-primary text-main hover:bg-primary-dark hover:border-primary-dark'
        : 'text-primary hover:text-primary-dark',
      {
        'border-disabled bg-disabled text-text':
          'disabled' in rest && rest.disabled,
      },
      className,
    ),
    ...rest,
  };

  useEffect(() => {
    ref.current?.();
  }, []);

  const handleAnchorNavigation = (
    event: MouseEvent | KeyboardEvent,
  ) => {
    if (
      event.type === 'keydown' &&
      !['Enter', ' '].includes((event as KeyboardEvent).key)
    ) {
      return;
    }
      handleAnchorClick({
        event,
        pathname,
        anchor: getHashId(props.href),
        ref,
        navigate,
      });
  };

  return 'href' in props && typeof props.href === 'string' ? (
    <a
      {...props}
      href={props.href}
      onClick={handleAnchorNavigation as MouseEventHandler}
      onKeyDown={handleAnchorNavigation as KeyboardEventHandler}
    >
      {children}
    </a>
  ) : (
    <button {...props}>{children}</button>
  );
}
