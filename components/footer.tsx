import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Footer({ t }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <footer className="mi-footer">
      <div className="mi-container mi-footer-inner">
        <span>© {new Date().getFullYear()} advenoh · SnapScreen</span>
        <nav className="mi-footer-links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            {t.footer.github}
          </a>
          <a href={siteConfig.issues} target="_blank" rel="noreferrer">
            {t.footer.issues}
          </a>
          <a href={siteConfig.license} target="_blank" rel="noreferrer">
            {t.footer.license}
          </a>
        </nav>
      </div>
    </footer>
  );
}
