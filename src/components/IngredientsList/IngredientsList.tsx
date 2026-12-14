import clsx from 'clsx';
import { Pointer } from '@/components/ui/Pointer';
import { HorizontalPosition } from '@/components/ui/Tooltip';
import type { Provider } from './ProviderTooltip';
import { IngredientsListItem } from './IngredientsListItem';

interface Position {
  x: number; // percentage of the parent container's width
  y: number; // percentage of the parent container's height
}

interface Ingredient {
  name: string;
  provider?: Provider;
}

export interface IngredientsListProps {
  title: string;
  position: Position;
  withPointer?: boolean;
  orientation?: HorizontalPosition;
  ingredients: Ingredient[];
}

export function IngredientsList({
  title,
  position,
  withPointer = true,
  orientation = HorizontalPosition.Left,
  ingredients,
}: Readonly<IngredientsListProps>) {
  return (
    <div
      className="lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2 flex flex-col gap-2 z-5 has-aria-expanded:z-20" 
      style={{ 
        left: `calc(50% + ${position.x}%)`, 
        top: `calc(50% + ${position.y}%)` 
      }}
    >
      {withPointer && (
        <Pointer className={clsx(
          'absolute! top-50 not-lg:hidden',
          orientation === HorizontalPosition.Left ? '-right-40' : '-left-40',
        )} />
      )}

      <h3 className="whitespace-nowrap not-lg:flex not-lg:justify-end">{title}</h3>

      <div className="relative h-px w-full bg-text">
        {withPointer && (
          <div className={clsx(
            'absolute h-px bg-text top-0 w-45 pointer-events-none not-lg:hidden',
            orientation === HorizontalPosition.Left
              ? 'left-full origin-top-left rotate-47'
              : 'right-full origin-top-right -rotate-47',
          )} />
        )}
      </div>

      <ul className={clsx(
        'relative flex flex-col lg:bg-text lg:text-main not-lg:border not-lg:border-text p-5',
        'before:content-[""] before:absolute before:top-0 before:w-0 before:h-0 before:border-10 before:border-text before:border-b-transparent not-lg:before:hidden',
        orientation === HorizontalPosition.Left
          ? 'lg:mr-6.25 not-lg:ml-6.25 before:left-full before:origin-top-right before:border-r-transparent'
          : 'ml-6.25 before:right-full before:origin-top-left before:border-l-transparent',
      )}>
        {ingredients.map(({ name, provider }) => (
          <IngredientsListItem
            key={name}
            name={name}
            provider={provider}
            orientation={orientation}
          />
        ))}
      </ul>
    </div>
  );
}
