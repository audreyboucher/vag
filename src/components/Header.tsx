import { Nav } from '@/components/Nav/Nav';
import type { Item } from '@/components/Nav/NavItem';
import logo from '@/assets/images/logo.svg';

const NAV_ITEMS: Item[] = [
  { name: 'Accueil', anchor: 'home' },
  { name: 'Qui sommes-nous', anchor: 'about' },
  {
    name: 'Carte',
    subMenu: [
      { name: 'Nos gaufres', anchor: 'waffles' },
      { name: 'Nos ingrédients', anchor: 'ingredients' },
    ],
  },
  {
    name: 'Nous trouver',
    subMenu: [
      { name: 'Événements à venir', anchor: 'events' },
      { name: 'Contact', anchor: 'contact' },
      { name: 'Réseaux sociaux', anchor: 'socials' },
    ],
  },
  { name: 'Actualités', available: false },
];

export function Header() {
  const scrollToTop = () => scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <header className="fixed top-0 left-0 right-0 flex justify-center h-header px-5 bg-header shadow-main drop-shadow-2xl">
      <div className="flex items-start justify-between h-full w-full max-w-desktop px-5">
        <button
          onClick={scrollToTop}
          onKeyDown={({ key }) => {
            if (['Enter', ' '].includes(key)) scrollToTop();
          }}
          aria-label="Remonter en haut de la page"
          className="flex justify-center items-center cursor-pointer border-4 border-header rounded-full bg-header shadow-main drop-shadow-2xl"
        >
          <img src={logo} alt="Logo Le Vélo à Gaufres" />
        </button>
        <Nav items={NAV_ITEMS} />
      </div>
    </header>
  );
}
