import { Section, Variant } from '@/components/Section';
import { MenuItem, type MenuItemProps as Waffle } from '@/components/MenuItem';
import CHEESE_WAFFLE from '@/assets/images/illustration/menu/cheese-waffle.jpg';
import SAUSAGE_WAFFLE from '@/assets/images/illustration/menu/sausage-waffle.jpg';
import CHOCOLATE_WAFFLE from '@/assets/images/illustration/menu/chocolate-waffle.jpg';
import SUGAR_WAFFLE from '@/assets/images/illustration/menu/sugar-waffle.jpg';
import CARAMEL_WAFFLE from '@/assets/images/illustration/menu/caramel-waffle.jpg';

const WAFFLES: Waffle[] = [
  {
    name: "Gaufre fourrée fromage",
    description: "Tomme de vache\n& légumes confits de saison",
    cover: CHEESE_WAFFLE,
  },
  {
    name: "Gaufre fourrée saucisse",
    description: "& légumes confits de saison\nsauce au choix: moutarde, ketchup ou sauce Piqu'Hans l'Enfumée",
    cover: SAUSAGE_WAFFLE,
  },
  {
    name: "Gaufre fourrée chocolat",
    cover: CHOCOLATE_WAFFLE,
  },
  {
    name: "Gaufre sucre glace",
    description: "à base de sucre de canne",
    cover: SUGAR_WAFFLE,
  },
  { 
    name: "Gaufre spéculoos caramel",
    cover: CARAMEL_WAFFLE,
  },
];

export function MenuSection() {
  return (
    <Section anchor="waffles" variant={Variant.COVER} aria-labelledby="menu-title" className="[&>div]:max-w-full px-0!">
      <h2 id="menu-title" className="sr-only absolute!">Nos gaufres</h2>
      <div className="flex items-stretch flex-1 overflow-x-auto snap-x snap-mandatory lg:overflow-hidden lg:snap-none scrollbar-none [&::-webkit-scrollbar]:hidden">
        {WAFFLES.map((waffle, index) => (
          <MenuItem
            key={waffle.name}
            {...waffle}
            isFirst={index === 0}
            isLast={index === WAFFLES.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
