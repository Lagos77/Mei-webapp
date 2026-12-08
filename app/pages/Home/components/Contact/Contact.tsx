import { useLanguage } from "~/i18n/LanguageContext";
import "./Contact.css";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="contact">
      <div className="contact-content">
        <div className="contact-info">
          <p>Störtloppsvägen 12</p>
          <p>129 47 Hägersten</p>
          <p>{t.home.contact.city}</p>
          <p className="contact-subway">
            <img src="/tunnelbana.svg" alt="" />
            <span className="contact-subway-line" aria-hidden="true" />
            {t.home.contact.subway}
          </p>
          <p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=7XV9%2B2H%20Huddinge%2C%20Sverige"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.home.contact.openMap}
            </a>
          </p>
        </div>

        <div className="contact-main">
          <h2>{t.home.contact.title}</h2>
          <p>
            <a href="mailto:meisweden@yahoo.com">meisweden@yahoo.com</a>
          </p>
        </div>
      </div>
    </section>
  );
}
