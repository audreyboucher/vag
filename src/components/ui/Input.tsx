import { useId, type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';

interface BaseProps {
  label: string;
  error?: string;
  inputClassName?: string;
}

interface InputTypeProps extends BaseProps, InputHTMLAttributes<HTMLInputElement> {
  type?: Exclude<InputHTMLAttributes<HTMLInputElement>['type'], 'textarea'>;
}

interface TextareaTypeProps extends BaseProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  type: 'textarea';
}

type InputProps = InputTypeProps | TextareaTypeProps;

export function Input({ label, error, type = 'text', className, inputClassName, ...props }: Readonly<InputProps>) {
  const id = useId();
  const errorId = `${id}-error`;
  const a11yProps = {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  const renderComponent = (input: ReactNode) => (
    <div
      className={
        clsx(
          'flex flex-col gap-1.5 text-primary has-focus:text-primary-dark',
          {
            'text-error!': error,
            'text-disabled!': 'disabled' in props && props.disabled,
          },
          className,
        )
      }
    >
      <label htmlFor={id} className="uppercase">{label}</label>
      {input}
      {error && (
        <span id={errorId} role="alert" className="px-5 py-2.5 rounded-lg border border-error bg-error/20 text-error text-sm mt-1">
          {error}
        </span>
      )}
    </div>
  );

  const baseInputClassName = 'border rounded-sm px-4 py-2 min-w-50';

  return renderComponent(
    type === 'textarea' ? (
      <textarea
        id={id}
        className={clsx('resize-none h-44', baseInputClassName, inputClassName)}
        {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        {...a11yProps}
        placeholder=""
      />
    ) : (
      <input
        id={id}
        className={clsx(baseInputClassName, inputClassName)}
        type={type}
        {...(props as InputHTMLAttributes<HTMLInputElement>)}
        {...a11yProps}
        placeholder=""
      />
    ),
  );
}
