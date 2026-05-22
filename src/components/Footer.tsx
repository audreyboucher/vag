interface Provider {
  name: string;
  author: string;
  role: string;
  href: string;
}

const PROVIDERS: Provider[] = [
  {
    name: 'pictures',
    author: 'Pauline Théon',
    role: 'Crédits photos',
    href: 'https://www.instagram.com/paulinetheon/',
  },
  {
    name: 'website',
    author: 'Audrey Boucher',
    role: '© Copyright 2026',
    href: 'https://audreyboucher.dev/',
  },
];

function Separator({ show }: { show: boolean }) {
  return show ? <span> | </span> : null;
}

export function Footer() {
  return (
    <footer className="p-5">
      <p className="text-right text-footer">
        {PROVIDERS.map(({ name, author, role, href }, index) => (
          <span key={`credits-${name}`}>
            <Separator show={!!index} />
            {role}
            {name === 'website' ? ' ' : ' : '}
            <a href={href} target="_blank" rel="noopener noreferrer">
              {author}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
