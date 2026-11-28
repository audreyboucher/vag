import { useRef } from 'react';
import { HorizontalPosition } from '@/components/ui/Tooltip';
import { Pointer } from '@/components/ui/Pointer';
import { Section, Variant } from '@/components/Section';
import { ParallaxWaffle } from '@/components/ParallaxWaffle';
import type { Provider } from '@/components/IngredientsList/ProviderTooltip';
import { IngredientsList, type IngredientsListProps } from '@/components/IngredientsList/IngredientsList';

const PROVIDERS: Record<string, Provider> = {
  'BIOCOOP': {
    name: 'Biocoop',
    location: 'Nantes, 44',
    link: 'https://www.biocoop.fr/',
    email: 'contact@biocoop.fr'
  },
  'O_BOCAL': {
    name: 'Ô Bocal',
    location: 'Nantes, 44',
    link: 'https://www.o-bocal.fr/',
    email: 'contact@o-bocal.fr'
  },
};

const INGREDIENTS_LISTS: IngredientsListProps[] = [
  {
    title: 'Nos garnitures salées (bio)',
    position: { x: 32, y: -40 },
    orientation: HorizontalPosition.Right,
    ingredients: [
      { name: "tomme de vache", provider: PROVIDERS['BIOCOOP'] },
      { name: "saucisse", provider: PROVIDERS['BIOCOOP'] },
      { name: "moutarde et ketchup", provider: PROVIDERS['BIOCOOP'] },
      { name: "huile d'olive", provider: PROVIDERS['O_BOCAL'] },
      { name: "herbes aromatiques", provider: PROVIDERS['O_BOCAL'] },
      { name: "légumes", provider: PROVIDERS['BIOCOOP'] },
    ],
  },
  {
    title: 'Nos garnitures sucrées (bio)',
    position: { x: 40, y: 0 },
    orientation: HorizontalPosition.Right,
    ingredients: [
      { name: "sucre de canne Fairtrade", provider: PROVIDERS['O_BOCAL'] },
      { name: "chocolat Fairtrade", provider: PROVIDERS['BIOCOOP'] },
      { name: "spéculoos", provider: PROVIDERS['BIOCOOP'] },
      { name: "caramel", provider: PROVIDERS['BIOCOOP'] },
    ],
  },
  {
    title: 'Notre pâte à gaufres bio',
    position: { x: -40, y: -15 },
    ingredients: [
      { name: "oeufs", provider: PROVIDERS['BIOCOOP'] },
      { name: "farine", provider: PROVIDERS['O_BOCAL'] },
      { name: "sel", provider: PROVIDERS['O_BOCAL'] },
      { name: "poudre à lever", provider: PROVIDERS['O_BOCAL'] },
      { name: "beurre demi-sel de baratte", provider: PROVIDERS['BIOCOOP'] },
      { name: "lait entier", provider: PROVIDERS['BIOCOOP'] },
    ],
  },
  {
    title: 'Nos boissons bio',
    position: { x: -42, y: 30 },
    withPointer: false,
    ingredients: [
      { name: "sirop de sucre de canne", provider: PROVIDERS['O_BOCAL'] },
      { name: "jus de citron", provider: PROVIDERS['O_BOCAL'] },
      { name: "lait entier", provider: PROVIDERS['BIOCOOP'] },
      { name: "cacao", provider: PROVIDERS['O_BOCAL'] },
    ],
  },
];

export function IngredientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <Section anchor="ingredients" variant={Variant.LIGHT} containerClassName="flex items-center">
      <div className="flex flex-col items-center w-full gap-25 my-37.5">
        <h2 className="before:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 600 120" 
            className="w-full h-auto overflow-visible"
          >
            <title>Ingrédients</title>
            <text
              x="50%"
              y={168}
              textAnchor="middle"
              letterSpacing="0.15em"
              fontSize={168}
              fill="var(--color-secondary)"
              stroke="currentColor"
              strokeWidth={1}
              fontFamily="var(--font-title)"
            >
              Ingrédients
            </text>
          </svg>
        </h2>

        <div className="relative flex justify-center w-full">
          <ParallaxWaffle ref={containerRef} />

          {INGREDIENTS_LISTS.map((listProps) => (
            <IngredientsList key={listProps.title} {...listProps} />
          ))}

          <div className="absolute left-1/2 bottom-10 flex items-center gap-5">
            <Pointer />
            <p>Ingrédients, papiers et bâtonnets compostés</p>
          </div>

          <p className="absolute -left-7.5 -bottom-5 flex items-start gap-2.5">
            <span className="text-4xl">*</span>
            <span>Produits bio d'entretien et d'hygiène</span>
          </p>
        </div>
      </div>
    </Section>
  );
}
