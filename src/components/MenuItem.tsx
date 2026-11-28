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
        '-mx-4 relative h-screen group transition-all duration-500 hover:z-2',
        isFirst || isLast ? 'flex-1 hover:flex-[1.3]' : 'flex-[1.3] hover:flex-[1.6]',
        {
          'ml-0': isFirst,
          'mr-0': isLast,
          'ml-[-10%]': !isFirst,
        },
        className,
      )}
      style={{ clipPath: `polygon(${isFirst ? 0 : 25}% 0%, 100% 0%, ${isLast ? 100 : 75}% 100%, 0% 100%)` }}
    >
      <figure className="absolute inset-0">
        <img
          src={cover}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </figure>

      <div className="absolute inset-0 w-62.5 h-62.5 m-auto p-2 flex-col justify-center items-center rounded-full bg-text/80 text-main text-center scale-75 hidden opacity-0 group-hover:flex group-hover:opacity-100 transition-opacity duration-500">
        <h3>{name}</h3>
        {description && (
          <p dangerouslySetInnerHTML={{ __html: description.replaceAll('\n', '<br />') }}></p>
        )}
      </div>
    </div>
  );
}
