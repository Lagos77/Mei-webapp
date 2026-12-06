import { useLanguage } from "~/i18n/LanguageContext";
import "./Mission.css";

export function Mission() {
  const { t } = useLanguage();

  return (
    <section id="mision" className="mission">
      <div className="mission-content">
        <span className="corner corner-tl" aria-hidden="true" />
        <span className="corner corner-tr" aria-hidden="true" />
        <span className="corner corner-bl" aria-hidden="true" />
        <span className="corner corner-br" aria-hidden="true" />

        <h2>{t.home.mission.title}</h2>
        {t.home.mission.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
