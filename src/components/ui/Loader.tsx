import type { CSSProperties } from 'react';

export function Loader() {
  return (
    <output
      className="fixed inset-0 flex items-center justify-center bg-main"
      style={{
        '--color-text-fill': '#feca46',
        '--color-text-stroke': '#ffffff',
      } as CSSProperties}
    >
      <style>{`
        @keyframes run {
          0% { transform: translateX(0px); }
          50% { transform: translateX(700px); }
          100% { transform: translateX(0px); }
        }
        .animate-mask-circle {
          animation: run 4s ease-in-out infinite;
        }
      `}</style>

      <span className="sr-only">Chargement</span>
      <svg aria-hidden="true" className="font-title text-9xl w-full max-w-3xl overflow-visible" viewBox="0 0 850 200">
        <defs>
          <text 
            id="Text" 
            x="50%" 
            y="50%" 
            dominantBaseline="central" 
            textAnchor="middle"
            className="tracking-widest"
          >
            Chargement
          </text>
          <circle id="Circle" cx="60" cy="100" r="120" />
        </defs>

        <mask id="Mask">
          <use href="#Circle" fill="#ffffff" className="animate-mask-circle" />
        </mask>

        <use href="#Text" fill="var(--color-text-fill)" mask="url(#Mask)" />
        <use href="#Text" stroke="var(--color-text-stroke)" strokeWidth=".75" strokeLinejoin="round" fill="none" />
      </svg>
    </output>
  );
}
