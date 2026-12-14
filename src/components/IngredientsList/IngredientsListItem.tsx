import clsx from 'clsx';
import type { HorizontalPosition } from '@/components/ui/Tooltip';
import { ProviderTooltip, type Provider } from '@/components/IngredientsList/ProviderTooltip';

interface IngredientsListItemProps {
  name: string;
  provider?: Provider;
  orientation?: HorizontalPosition;
}

export function IngredientsListItem({ name, provider, orientation }: Readonly<IngredientsListItemProps>) {
  return (
    <li
      className={clsx(
        'transition-colors hover:text-primary text-base',
        'before:content-["•"] before:mr-2.5 before:text-currentColor',
        'has-aria-expanded:text-primary',
      )}
    >
      {provider ? (
        <ProviderTooltip provider={provider} position={orientation}>
          {name}
        </ProviderTooltip>
      ) : (
        name
      )}
    </li>
  );
}
