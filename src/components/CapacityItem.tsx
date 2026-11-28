import { cloneElement, isValidElement, Fragment, type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';

interface CapacityItemProps {
  title: string;
  children?: ReactElement<{ className?: string }>;
}

export function CapacityItem({ title, children }: Readonly<CapacityItemProps>) {
  const renderChildren = () => {
    if (!children) return null;

    if (isValidElement(children)) {
      if (children.type === Fragment) {
        return (
          <div className="capacity-item">
            {(children.props as { children?: ReactNode }).children}
          </div>
        );
      }

      const element = children as ReactElement<{ className?: string }>;
      return cloneElement(element, {
        className: clsx('capacity-item', element.props.className),
      });
    }

    return <div className="capacity-item">{children}</div>;
  };

  return (
    <div className="flex flex-col items-center gap-7.5">
      <h3>{title}</h3>
      {renderChildren()}
    </div>
  );
}
