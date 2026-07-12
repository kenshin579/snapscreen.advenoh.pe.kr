import type { Dict } from '@/lib/i18n/types';

export function Shortcuts({ t }: { t: Dict }) {
  return (
    <section className="mi-section alt" id="shortcuts">
      <div className="mi-container narrow">
        <div className="mi-section-head">
          <div className="mi-eyebrow">{t.shortcuts.eyebrow}</div>
          <h2 className="mi-h2">{t.shortcuts.title}</h2>
          <p className="mi-lead">{t.shortcuts.lead}</p>
        </div>
        <div className="mi-keys-groups">
          {t.shortcuts.groups.map((group) => (
            <div key={group.name} className="mi-keys-group">
              <h3>{group.name}</h3>
              <table className="mi-keys">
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
