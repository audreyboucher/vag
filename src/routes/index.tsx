import { createFileRoute } from '@tanstack/react-router';
import { HeroSection } from '@/components/sections/HeroSection';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <>
      <HeroSection />
    </>
  );
}
