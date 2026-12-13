import clsx from 'clsx';
import type { HorizontalPosition } from '@/components/ui/Tooltip';
import { ProviderTooltip, type Provider } from '@/components/IngredientsList/ProviderTooltip';

interface IngredientsListItemProps {
  name: string;
  provider?: Provider;
  orientation?: HorizontalPosition;
}

export function IngredientsListItem({ name, provider, orientation }: Readonly<IngredientsListItemProps>) {
  const renderListItem = (isOpen = false) => (
    <li
      className={clsx(
        'transition-colors hover:text-primary text-base',
        'before:content-["•"] before:mr-2.5 before:text-currentColor',
        {
          'cursor-help': provider,
          'text-primary': isOpen,
        },
      )}
    >
      {name}
    </li>
  );

  return provider
    ? (
      <ProviderTooltip provider={provider} position={orientation}>
        {(isOpen) => renderListItem(isOpen)}
      </ProviderTooltip>
    )
    : renderListItem(false);
}
