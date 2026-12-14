import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Section, Variant } from '@/components/Section';
import { Button } from '@/components/ui/Button';
import BG_IMAGE from '@/assets/images/hero.png';
import { useAnchorClick } from '@/utils/scroll';

export function HeroSection() {
  const onAnchorClick = useAnchorClick();

  return (
    <Section
      anchor="home"
      aria-labelledby="hero-title"
      variant={Variant.COVER}
      className="bg-cover bg-center bg-no-repeat max-lg:py-7.5 not-lg:min-h-hero!"
      containerClassName="flex flex-col justify-between! max-lg:items-center"
      style={{ backgroundImage: `url(${BG_IMAGE})` }}
    >
      <div className="flex flex-col justify-center lg:flex-1 lg:max-w-87.5 lg:h-full bg-main/60 p-5 gap-2.5 lg:gap-5">
        <h1 id="hero-title">
          Réservez le vélo à gaufres Pour vos événements festifs privés et
          publics
        </h1>
        <p>
          Gaufres fourrées salées, sucrées et bonne humeur garanties !
        </p>

        <div className="flex flex-wrap gap-2">
          <Button variant="primary" href="#socials" className="flex-1">
            Où nous trouver
          </Button>
          <Button variant="secondary" href="#waffles" className="flex-1">
            Nos gaufres
          </Button>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Aller à la section Qui sommes-nous"
        onClick={(event) => { onAnchorClick(event, 'about'); }}
        className="flex flex-col justify-center animate-[bounce_3s_infinite] lg:hidden"
      >
        <ExpandMoreIcon className="text-primary/40" />
        <ExpandMoreIcon className="text-primary/70 -mt-2.5" />
        <ExpandMoreIcon className="text-primary -mt-2.5" />
      </a>
    </Section>
  );
}
