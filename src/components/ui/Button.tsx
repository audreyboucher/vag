import {
  type MouseEvent,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type DetailedHTMLProps,
} from 'react';
import { clsx } from 'clsx';
import { getHashId, useAnchorClick } from '@/utils/scroll.ts';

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
  const onAnchorClick = useAnchorClick();
  const props = {
    className: clsx(
      'gap-1 border-1 rounded-sm px-4 py-2 font-bold text-button uppercase whitespace-nowrap text-center cursor-pointer transition-colors duration-200',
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

  const handleAnchorNavigation = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isAnchorProps(props)) {
      onAnchorClick(event, getHashId(props.href));
    }
  };

  return isAnchorProps(props) ? (
    <a
      {...props}
      href={props.href}
      onClick={handleAnchorNavigation}
    />
  ) : (
    <button {...props} />
  );
}
