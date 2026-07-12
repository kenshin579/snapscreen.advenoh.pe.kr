import { Icon } from '@/lib/icons';
import type { Dict } from '@/lib/i18n/types';

export function Features({ t }: { t: Dict }) {
  return (
    <section className="mi-section alt" id="features">
      <div className="mi-container">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.features.eyebrow}</div>
          <h2 className="mi-h2">{t.features.title}</h2>
          <p className="mi-lead">{t.features.lead}</p>
        </div>
        <div className="mi-grid">
          {t.features.items.map((item) => (
            <div key={item.title} className="mi-card">
              <span className="mi-card-icon">
                <Icon name={item.icon} size={18} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
