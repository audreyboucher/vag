import { createFileRoute } from '@tanstack/react-router';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { CapacitySection } from '@/components/sections/CapacitySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { IngredientsSection } from '@/components/sections/IngredientsSection';
import { MenuSection } from '@/components/sections/MenuSection';
import { SocialsSection } from '@/components/sections/SocialsSection';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CapacitySection />
      <ContactSection />
      <IngredientsSection />
      <MenuSection />
      <SocialsSection />
    </>
  );
}
