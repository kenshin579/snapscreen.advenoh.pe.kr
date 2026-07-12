import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { LangToggle } from './lang-toggle';
import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Nav({ t, lang }: { t: Dict; lang: 'en' | 'ko' }) {
  const home = lang === 'ko' ? '/ko/' : '/';
  return (
    <header className="ss-nav">
      <div className="ss-container ss-nav-inner">
        <Link href={home} className="ss-logo">
          <Icon name="logo" size={20} />
          SnapScreen
        </Link>
        <nav className="ss-nav-links">
          <a href={`${home}#features`}>{t.nav.features}</a>
          <a href={`${home}#screenshots`}>{t.nav.screenshots}</a>
          <a href={`${home}#shortcuts`}>{t.nav.shortcuts}</a>
          <a href={`${home}#install`}>{t.nav.install}</a>
        </nav>
        <div className="ss-nav-actions">
          <a
            className="ss-icon-btn"
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icon name="github" size={16} />
          </a>
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
