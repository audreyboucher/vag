interface Provider {
  name: string;
  author: string;
  role: string;
  href: string;
}

interface WebsiteProvider extends Omit<Provider, 'role'> {
  copyrightYear: number;
}

const PROVIDERS: (Provider | WebsiteProvider)[] = [
  {
    name: 'pictures',
    author: 'Pauline Théon',
    role: 'Crédits photos',
    href: 'https://www.instagram.com/paulinetheon/',
  },
  {
    name: 'website',
    author: 'Audrey Boucher',
    copyrightYear: 2026,
    href: 'https://audreyboucher.dev/',
  },
];

function Separator({ show }: { show: boolean }) {
  return show ? <span aria-hidden="true"> | </span> : null;
}

export function Footer() {
  return (
    <footer className="p-5">
      <p className="text-right text-footer max-w-desktop mx-auto px-5">
        {PROVIDERS.map(({ name, author, href, ...rest }, index) => (
          <span key={`credits-${name}`}>
            <Separator show={!!index} />
            {'copyrightYear' in rest
              ? `© Copyright ${rest.copyrightYear} `
              : `${rest.role} : `}
            <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
              {author}
              <span className="sr-only"> (nouvelle fenêtre)</span>
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
