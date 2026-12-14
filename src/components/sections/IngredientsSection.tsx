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
    <Section
      anchor="ingredients"
      aria-labelledby="ingredients-title"
      variant={Variant.LIGHT}
      containerClassName="flex items-center not-lg:py-10"
    >
      <div className="flex flex-col items-center w-full gap-25 lg:my-37.5">
        <h2 id="ingredients-title" className="before:hidden w-full max-w-[calc(100vw-4rem)] lg:max-w-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 920 120"
            role="img"
            aria-label="Ingrédients"
            className="w-full h-auto overflow-visible lg:mx-auto lg:w-115"
          >
            <text
              x="50%"
              y={168}
              textAnchor="middle"
              letterSpacing="0.15em"
              fontSize={168}
              fill="var(--color-secondary)"
              stroke="var(--color-text)"
              strokeWidth={2.5}
              fontFamily="var(--font-title)"
            >
              Ingrédients
            </text>
          </svg>
        </h2>

        <div className="relative flex not-lg:flex-col justify-center w-full">
          <div className="lg:contents not-lg:absolute not-lg:inset-y-0 not-lg:left-0 not-lg:w-[120vw] not-lg:pointer-events-none">
            <div className="lg:contents not-lg:sticky not-lg:top-[calc(50dvh-100vw)]">
              <ParallaxWaffle ref={containerRef} className="not-lg:w-full not-lg:*:w-full not-lg:translate-x-[-63%] not-lg:-scale-x-100" />
            </div>
          </div>

          <div className="lg:contents not-lg:flex flex-col gap-7.5 not-lg:pl-[20vw]">
            {INGREDIENTS_LISTS.map((listProps) => (
              <IngredientsList key={listProps.title} {...listProps} />
            ))}

            <div className="lg:contents flex flex-col gap-1.25 text-base not-lg:ml-[-20vw]">
              <div className="lg:absolute left-1/2 bottom-10 flex items-start lg:items-center gap-2.5 lg:gap-5 lg:w-max">
                <Pointer className="not-lg:hidden" />
                <span className="text-4xl leading-6 translate-y-1.5 lg:hidden" aria-hidden="true">*</span>
                <p>Ingrédients, papiers et bâtonnets compostés</p>
              </div>

              <p className="lg:absolute -left-7.5 -bottom-5 flex items-start gap-2.5 lg:w-max">
                <span className="text-4xl leading-6 translate-y-1.5" aria-hidden="true">*</span>
                <span>Produits bio d'entretien et d'hygiène</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
