import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Hero({ t }: { t: Dict; lang: 'en' | 'ko' }) {
  return (
    <section className="ss-hero">
      <div className="ss-container">
        <div className="ss-hero-badge">{t.hero.badge}</div>
        <h1>
          {t.hero.title1}
          <br />
          <span className="ss-grad-text">{t.hero.title2}</span>
        </h1>
        <p className="ss-hero-lead">{t.hero.lead}</p>
        <div className="ss-hero-actions">
          <a className="ss-btn primary" href={siteConfig.releases} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} />
            {t.hero.download}
          </a>
          <a className="ss-btn ghost" href={siteConfig.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={16} />
            {t.hero.github}
          </a>
        </div>
        <div className="ss-pills">
          {t.hero.pills.map((p) => (
            <span key={p} className="ss-pill">
              {p}
            </span>
          ))}
        </div>
        <div className="ss-hero-shot">
          <img src="/screenshots/annotation-editor.png" alt={t.hero.shotAlt} width={1852} height={1430} />
        </div>
      </div>
    </section>
  );
}
