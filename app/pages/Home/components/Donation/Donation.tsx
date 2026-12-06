import { useLanguage } from "~/i18n/LanguageContext";
import "./Donation.css";

const SWISH_NUMBER = "1230985580";

const swishLink = `swish://payment?data=${encodeURIComponent(
  JSON.stringify({
    version: 1,
    payee: { value: SWISH_NUMBER, editable: false },
    message: { value: "Gracias mi Señor.", editable: true },
  })
)}`;

export function Donation() {
  const { t } = useLanguage();

  return (
    <section className="donation">
      <div className="donation-content">
        <h2>{t.home.donation.title}</h2>
        <p>{t.home.donation.text}</p>

        <a className="donation-button" href={swishLink}>
          <img src="/swish.png" alt="Swish" />
        </a>

        <img className="donation-qr" src="/swish-qr.svg" alt="Swish QR" />

        <p className="donation-swish">
          <strong>{SWISH_NUMBER}</strong>
        </p>
      </div>
    </section>
  );
}
