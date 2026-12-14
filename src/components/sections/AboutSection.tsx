import { Section, Variant } from '@/components/Section';
import COVER from '@/assets/images/illustration/about/cover.jpg';
import O_BOCAL from '@/assets/images/logos/Ô Bocal.svg';
import BIOCOOP from '@/assets/images/logos/Biocoop.svg';
import PUR_BEURRE from '@/assets/images/logos/Pur Beurre.svg';
import LES_BOUILLONNANTES from '@/assets/images/logos/Les Bouillonnantes.svg';

interface Partner {
  name: string;
  image: string;
  url: string;
}

const PROVIDERS: Partner[] = [
  {
    name: "Ô Bocal",
    image: O_BOCAL,
    url: 'https://obocal.com/',
  },
  {
    name: "Biocoop",
    image: BIOCOOP,
    url: 'https://www.biocoop.fr/',
  },
];

const MEDIAS: Partner[] = [
  {
    name: "Pur Beurre",
    image: PUR_BEURRE,
    url: 'https://www.tourismebretagne.com/preparer-mon-sejour/ou-manger/restaurants/?autoselect_id=9273',
  },
  {
    name: "Les Bouillonnantes",
    image: LES_BOUILLONNANTES,
    url: 'https://les-bouillonnantes.com/',
  },
];

export function AboutSection() {
  return (
    <Section anchor="about" aria-labelledby="about-title" variant={Variant.HIGHLIGHT} containerClassName="flex items-center">
      <div className="flex flex-col items-center gap-25 w-full">
        <div className="flex justify-center not-lg:flex-col-reverse items-stretch w-full gap-8">
          <figure className="w-full max-w-150 min-h-full">
            <img src={COVER} alt="Le vélo à gaufres" className="min-h-full object-cover" />
          </figure>

          <div className="flex flex-col justify-center w-full max-w-125 gap-7.5">
            <h2 id="about-title" className="text-secondary">Qui sommes-nous</h2>
            <h3>Le foodbike salé sucré bio et local créé par Marie-Astrid en 2021</h3>
            <p>Nous proposons des gaufres fourrées salées et sucrées. Vous pourrez saliver sur les recettes plus bas ! Marie-Astrid achète tous ses ingrédients bio à des producteurices locaux et à des artisans autour de Nantes. Tout le reste vient de :</p>

            <div className="flex justify-center items-center gap-5">
              {PROVIDERS.map(({ name, image, url }) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                  <img className="h-10" src={image} alt={name} />
                  <span className="sr-only"> (nouvelle fenêtre)</span>
                </a>
              ))}
            </div>

            <p>Nous avons à cœur de vous proposer des gaufres gourmandes, facile à manger et saines !</p>
          </div>
        </div>

        <div className="flex not-lg:flex-col items-center gap-7.5">
          <h3>Psst..! 🤗</h3>
          <p className="not-lg:text-center">Retrouvez aussi le Vélo à Gaufres dans ces guides du bien-manger et du bien-boire :</p>

          <div className="flex justify-center items-center gap-5">
            {MEDIAS.map(({ name, image, url }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                <img className="h-15" src={image} alt={name} />
                <span className="sr-only"> (nouvelle fenêtre)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
