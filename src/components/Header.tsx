import { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import { Nav } from '@/components/Nav/Nav';
import { Dialog } from '@/components/ui/Dialog';
import type { Item } from '@/components/Nav/NavItem';
import logo from '@/assets/images/logo.svg';

const NAV_ITEMS: Item[] = [
  { name: 'Accueil', anchor: 'home' },
  {
    name: 'À propos',
    subMenu: [
      { name: 'Qui sommes-nous ?', anchor: 'about' },
      { name: 'Le vélo à gaufres pour qui ?', anchor: 'capacity' },
    ],
  },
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
      { name: 'Événements à venir', available: false },
      { name: 'Contact', anchor: 'contact' },
      { name: 'Réseaux sociaux', anchor: 'socials' },
    ],
  },
  { name: 'Actualités', available: false },
];

export const ANCHORS = NAV_ITEMS.flatMap((item) => {
  if ('anchor' in item) return [item.anchor];

  if ('subMenu' in item)
    return item.subMenu
      .filter((sub) => 'anchor' in sub)
      .map((sub) => sub.anchor);

  return [];
});


export function Header() {
  const scrollToTop = () => scrollTo({ top: 0, behavior: 'smooth' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const query = globalThis.matchMedia('(min-width: 64rem)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 flex justify-center h-header px-5 bg-header shadow-main drop-shadow-2xl z-10">
      <div className="flex items-center justify-between h-full w-full max-w-desktop lg:px-5">
        <button
          onClick={scrollToTop}
          aria-label="Remonter en haut de la page"
          className="flex justify-center self-start items-center cursor-pointer border-4 border-header rounded-full bg-header shadow-main drop-shadow-2xl max-w-16.25 lg:max-w-none"
        >
          <img src={logo} alt="" />
        </button>

        <button
          onClick={() => setIsMenuOpen(true)}
          aria-label="Menu"
          aria-haspopup="dialog"
          aria-expanded={isMenuOpen}
          className="cursor-pointer lg:hidden"
        >
          <MenuIcon />
        </button>

        <Nav items={NAV_ITEMS} />

        <Dialog
          open={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          label="Menu de navigation"
        >
          <Nav
            items={NAV_ITEMS}
            isDrawer
            onNavigate={() => setIsMenuOpen(false)}
          />
        </Dialog>
      </div>
    </header>
  );
}
