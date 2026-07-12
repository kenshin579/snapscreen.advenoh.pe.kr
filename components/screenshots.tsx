import type { Dict } from '@/lib/i18n/types';

const SRCS = [
  { src: '/screenshots/home-window.png', width: 1104, height: 992 },
  { src: '/screenshots/annotation-editor.png', width: 1852, height: 1430 },
  { src: '/screenshots/settings.png', width: 1464, height: 1140 },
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
            <figure key={SRCS[i].src} className="ss-shot">
              <img src={SRCS[i].src} alt={shot.alt} width={SRCS[i].width} height={SRCS[i].height} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
