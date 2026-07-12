import { Icon } from '@/lib/icons';
import type { Dict } from '@/lib/i18n/types';

export function Features({ t }: { t: Dict }) {
  return (
    <section className="ss-section alt" id="features">
      <div className="ss-container">
        <div className="ss-section-head">
          <div className="ss-eyebrow">{t.features.eyebrow}</div>
          <h2 className="ss-h2">{t.features.title}</h2>
          <p className="ss-lead">{t.features.lead}</p>
        </div>
        <div className="ss-grid">
          {t.features.items.map((item) => (
            <div key={item.title} className="ss-card">
              <span className="ss-card-icon">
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
