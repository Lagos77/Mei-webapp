import { useLanguage } from "~/i18n/LanguageContext";
import "./Contact.css";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="contact">
      <div className="contact-content">
        <div className="contact-info">
          <h2>{t.home.contact.title}</h2>
          <p>Störtloppsvägen 12</p>
          <p>129 47 Hägersten</p>
          <p className="contact-subway">
            <img src="/tunnelbana.svg" alt="" />
            <span className="contact-subway-line" aria-hidden="true" />
            {t.home.contact.subway}
          </p>
          <p>
            <a href="mailto:meisweden@yahoo.com">meisweden@yahoo.com</a>
          </p>
        </div>

        <iframe
          className="contact-map"
          title={t.home.contact.mapTitle}
          src="https://www.google.com/maps?q=59.2926002,17.9689139&z=15&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
