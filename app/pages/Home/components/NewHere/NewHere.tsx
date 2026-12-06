import { useLanguage } from "~/i18n/LanguageContext";
import "./NewHere.css";

export function NewHere() {
  const { t } = useLanguage();

  return (
    <section className="new-here">
      <div className="new-here-content">
        <h2>{t.home.newHere.title}</h2>
        <p>{t.home.newHere.intro}</p>

        <div className="new-here-grid">
          {t.home.newHere.items.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <div className="new-here-divider" aria-hidden="true" />
              <p>{item.text}</p>
              {item.list && (
                <ul className="new-here-list">
                  {item.list.map((row) => (
                    <li key={row.time}>
                      <strong>{row.time}</strong> {row.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
