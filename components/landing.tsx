import { Nav } from './nav';
import { Hero } from './hero';
import { Features } from './features';
import { Screenshots } from './screenshots';
import { Shortcuts } from './shortcuts';
import { Install } from './install';
import { Footer } from './footer';
import type { Dict } from '@/lib/i18n/types';

export function Landing({ t, lang }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <>
      <Nav t={t} lang={lang} />
      <main>
        <Hero t={t} lang={lang} />
        <Features t={t} />
        <Screenshots t={t} />
        <Shortcuts t={t} />
        <Install t={t} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
