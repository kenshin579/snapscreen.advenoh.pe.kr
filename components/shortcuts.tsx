import type { Dict } from '@/lib/i18n/types';

export function Shortcuts({ t }: { t: Dict }) {
  return (
    <section className="ss-section alt" id="shortcuts">
      <div className="ss-container narrow">
        <div className="ss-section-head">
          <div className="ss-eyebrow">{t.shortcuts.eyebrow}</div>
          <h2 className="ss-h2">{t.shortcuts.title}</h2>
          <p className="ss-lead">{t.shortcuts.lead}</p>
        </div>
        <div className="ss-keys-groups">
          {t.shortcuts.groups.map((group) => (
            <div key={group.name} className="ss-keys-group">
              <h3>{group.name}</h3>
              <table className="ss-keys">
                <thead>
                  <tr>
                    <th>{t.shortcuts.colAction}</th>
                    <th>{t.shortcuts.colKey}</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.action}>
                      <td>{item.action}</td>
                      <td>
                        <kbd>{item.keys}</kbd>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
