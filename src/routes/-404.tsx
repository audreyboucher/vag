import { useEffect } from 'react';
import WAFFLE from '@/assets/images/illustration/404/Waffle.png';
import { Section, Variant } from '@/components/Section';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Page introuvable - ${previousTitle}`;

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <Section variant={Variant.DARK} containerClassName="flex-row justify-between! items-center">
      <figure className="relative fit-content">
        {[100, 60, 30, 10].map((opacity, index) => (
          <img
            key={`waffle-404-${index}`}
            src={WAFFLE}
            className={index ? 'absolute inset-0' : 'relative'}
            style={{
              opacity: opacity / 100,
              left: index > 0 ? `${index * 60}%` : undefined,
            }}
            alt=""
          />
        )).reverse()}
      </figure>

      <div className="flex flex-col w-1/2 max-w-2xl gap-5 items-center text-center px-10">
        <h1>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 300 200"
            role="img"
            aria-label="404"
            className="w-full h-auto overflow-visible"
          >
            <text
              x="50%"
              y={182}
              textAnchor="middle"
              letterSpacing="0.15em"
              fontSize={182}
              fill="var(--color-secondary)"
              stroke="currentColor"
              strokeWidth={1}
              fontFamily="var(--font-title)"
            >
              404
            </text>
          </svg>
        </h1>

        <h2 className="text-3xl! before:hidden">Oh oh ! <span aria-hidden="true">😱</span></h2>
        <p>Après avoir bien cherché partout et retourné la Terre entière, on n’a pas pu retrouver cette page.</p>
        <p>On dirait qu’elle n’existe simplement pas ou plus !</p>

        <Button variant="primary" href="/">Retourner à l’accueil</Button>
      </div>
    </Section>
  );
}
