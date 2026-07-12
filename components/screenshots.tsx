import type { Dict } from '@/lib/i18n/types';

const SRCS = [
  '/screenshots/home-window.png',
  '/screenshots/annotation-editor.png',
  '/screenshots/settings.png',
];

export function Screenshots({ t }: { t: Dict }) {
  return (
    <section className="ss-section" id="screenshots">
      <div className="ss-container">
        <div className="ss-section-head">
          <div className="ss-eyebrow">{t.screenshots.eyebrow}</div>
          <h2 className="ss-h2">{t.screenshots.title}</h2>
          <p className="ss-lead">{t.screenshots.lead}</p>
        </div>
        <div className="ss-shots">
          {t.screenshots.shots.map((shot, i) => (
            <figure key={SRCS[i]} className="ss-shot">
              <img src={SRCS[i]} alt={shot.alt} width={1200} height={800} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
