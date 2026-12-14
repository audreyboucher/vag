import EmailOutlined from '@mui/icons-material/EmailOutlined';
import LocalPhoneOutlined from '@mui/icons-material/LocalPhoneOutlined';
import Facebook from '@mui/icons-material/Facebook';
import Instagram from '@mui/icons-material/Instagram';
import { EMAIL_ADDRESS } from '@/utils/constants';
import { Section, Variant } from '@/components/Section';
import { InstagramFeed } from '@/components/InstagramFeed';

const PHONE_NUMBER = '+33 (0) 6 12 34 56 78';
const FACEBOOK_URL = 'https://www.facebook.com/VeloaGaufres/';
const INSTAGRAM_URL = 'https://www.instagram.com/veloagaufres';

export function SocialsSection() {
  return (
    <Section anchor="socials" aria-labelledby="socials-title" variant={Variant.LIGHT} containerClassName="flex items-center">
      <div className="flex not-lg:flex-col items-center gap-header">
        <div className="flex flex-col gap-5 max-w-100 [&>a]:flex [&>a]:gap-2.5 [&>a]:items-center">
          <h2 id="socials-title" className="text-primary-dark">Suivez-nous</h2>
          <p>Retrouvez-nous sur les réseaux pour découvrir nos prochaines étapes, nos nouvelles recettes et les coulisses de nos gaufres.</p>
          <p>Une question, un événement à organiser ? Écrivez-nous ou appelez-nous, on se fera un plaisir de vous répondre !</p>

          <a href={`mailto:${EMAIL_ADDRESS}`}>
            <EmailOutlined />
            <span>{EMAIL_ADDRESS}</span>
          </a>

          <a href={`tel:${PHONE_NUMBER}`}>
            <LocalPhoneOutlined />
            <span>{PHONE_NUMBER}</span>
          </a>

          <div className="flex gap-3.75 text-5xl not-lg:justify-center">
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook (nouvelle fenêtre)"><Facebook fontSize="inherit" /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram (nouvelle fenêtre)"><Instagram fontSize="inherit" /></a>
          </div>
        </div>
        <InstagramFeed />
      </div>
    </Section>
  );
}
