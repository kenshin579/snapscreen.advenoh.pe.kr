import type { Dict } from '@/lib/i18n/types';

const SRCS = [
  '/screenshots/home-window.png',
  '/screenshots/annotation-editor.png',
  '/screenshots/settings.png',
];

export function Screenshots({ t }: { t: Dict }) {
  return (
    <section className="mi-section" id="screenshots">
      <div className="mi-container">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.screenshots.eyebrow}</div>
          <h2 className="mi-h2">{t.screenshots.title}</h2>
          <p className="mi-lead">{t.screenshots.lead}</p>
        </div>
        <div className="mi-shots">
          {t.screenshots.shots.map((shot, i) => (
            <figure key={SRCS[i]} className="mi-shot">
              <img src={SRCS[i]} alt={shot.alt} width={1200} height={800} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
