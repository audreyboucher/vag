import { createRootRoute, Outlet, useLocation } from '@tanstack/react-router';
import { useEffect } from 'react';
import { isSpyHash, tryScroll } from '@/utils/scroll';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const Route = createRootRoute({
  component: Layout,
});

function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== '/' || !hash || isSpyHash(hash)) return;
    let frameId = tryScroll(hash) ?? 0;

    return () => {
      if (frameId) globalThis.cancelAnimationFrame(frameId);
    };
  }, [pathname, hash]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip">
      <Header />
      <main className="flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
