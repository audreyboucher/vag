import {
  useEffect,
  useRef,
  type MouseEvent,
  type MouseEventHandler,
  type KeyboardEvent,
  type KeyboardEventHandler,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type DetailedHTMLProps,
} from 'react';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { clsx } from 'clsx';
import { getHashId, handleAnchorClick } from '@/utils/scroll.ts';

type ButtonVariant = 'primary' | 'secondary';
type AnchorProps = DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>;

type ButtonProps = {
  variant?: ButtonVariant;
} & (DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> | AnchorProps);

function isAnchorProps(props: ButtonProps): props is AnchorProps {
  return 'href' in props && typeof props.href === 'string';
}

export function Button({
  variant,
  className,
  ...rest
}: Readonly<ButtonProps>) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const ref = useRef<null | (() => void)>(null);
  const props = {
    className: clsx(
      'gap-1 border-1 rounded-sm px-4 py-2 font-bold text-button uppercase cursor-pointer transition-colors duration-200',
      variant === 'primary'
        ? 'bg-primary border-primary text-main hover:bg-primary-dark hover:border-primary-dark'
        : 'text-primary hover:text-primary-dark',
      {
        'border-disabled bg-disabled text-text cursor-not-allowed':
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
    event: MouseEvent<HTMLAnchorElement> | KeyboardEvent<HTMLAnchorElement>,
  ) => {
    if (
      event.type === 'keydown' &&
      !['Enter', ' '].includes((event as KeyboardEvent).key)
    ) return;

    if (isAnchorProps(props)) {
      handleAnchorClick({
        event,
        pathname,
        anchor: getHashId(props.href),
        ref,
        navigate,
      });
    }
  };

  return isAnchorProps(props) ? (
    <a
      {...props}
      href={props.href}
      onClick={handleAnchorNavigation as MouseEventHandler}
      onKeyDown={handleAnchorNavigation as KeyboardEventHandler}
    />
  ) : (
    <button {...props} />
  );
}
