import { Icon } from '@/lib/icons';
import { siteConfig } from '@/lib/site-config';
import type { Dict } from '@/lib/i18n/types';

export function Install({ t }: { t: Dict }) {
  return (
    <section className="mi-section" id="install">
      <div className="mi-container narrow">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.install.eyebrow}</div>
          <h2 className="mi-h2">{t.install.title}</h2>
          <p className="mi-lead">{t.install.lead}</p>
        </div>
        <div className="mi-install-steps">
          <div className="mi-install-card">
            <h3>{t.install.step1Title}</h3>
            <p>{t.install.step1Body}</p>
          </div>
          <div className="mi-install-card">
            <h3>{t.install.step2Title}</h3>
            <p>{t.install.step2Body}</p>
            <code className="mi-code">{t.install.step2Cmd}</code>
          </div>
          <div className="mi-install-card">
            <h3>{t.install.step3Title}</h3>
            <p>{t.install.step3Body}</p>
            <ol className="mi-install-list">
              {t.install.step3Steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mi-install-cta">
          <a className="mi-btn primary" href={siteConfig.releases} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} />
            {t.install.button}
          </a>
        </div>
      </div>
    </section>
  );
}
