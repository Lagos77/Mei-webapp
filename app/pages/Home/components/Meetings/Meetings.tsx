import { useLanguage } from "~/i18n/LanguageContext";
import "./Meetings.css";

const images = ["/pray.jpeg", "/youth.jpeg", "/mass.jpeg"];

export function Meetings() {
  const { t } = useLanguage();

  return (
    <section className="meetings">
      <h2>{t.home.meetings.title}</h2>

      <div className="meetings-grid">
        {t.home.meetings.items.map((m, i) => (
          <div key={m.name} className="meeting-card">
            <img className="meeting-image" src={images[i]} alt="" />

            <div className="meeting-text">
              <h3>{m.name}</h3>
              <p>{m.day}</p>
              <p>{m.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
