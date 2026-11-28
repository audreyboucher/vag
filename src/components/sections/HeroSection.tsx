import { Section, Variant } from '@/components/Section';
import { Button } from '@/components/ui/Button';
import BG_IMAGE from '@/assets/images/hero.png';

export function HeroSection() {
  return (
    <Section
      anchor="home"
      variant={Variant.COVER}
      className="bg-cover bg-center bg-no-repeat"
      containerClassName="flex flex-col"
      style={{ backgroundImage: `url(${BG_IMAGE})` }}
    >
      <div className="flex flex-col justify-center flex-1 max-w-87.5 h-full bg-main/60 p-5 gap-5">
        <h1>
          Réservez le vélo à gaufres Pour vos événements festifs privés et
          publics
        </h1>
        <p>
          Gaufres fourrées salées, sucrées et bonne humeur garanties !
        </p>
        <div className="flex items-center gap-2">
          <Button variant="primary" href="#socials">
            Où nous trouver
          </Button>
          <Button variant="secondary" href="#waffles">
            Nos gaufres
          </Button>
        </div>
      </div>
    </Section>
  );
}
