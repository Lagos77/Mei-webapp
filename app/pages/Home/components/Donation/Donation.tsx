import { useLanguage } from "~/i18n/LanguageContext";
import type { MouseEvent } from "react";
import "./Donation.css";

const SWISH_NUMBER = "1230985580";
const SWISH_DISPLAY = "123 098 55 80";

const APP_STORE_URL =
  "https://apps.apple.com/se/app/swish-payments/id563204724";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=se.bankgirot.swish";

const swishLink = `swish://payment?data=${encodeURIComponent(
  JSON.stringify({
    version: 1,
    payee: { value: SWISH_NUMBER, editable: false },
    message: { value: "Gracias mi Señor.", editable: true },
  })
)}`;

function openSwish(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();

  const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const storeUrl = isIos ? APP_STORE_URL : PLAY_STORE_URL;

  const timer = window.setTimeout(() => {
    window.location.href = storeUrl;
  }, 1500);

  // The app opened, so the page is hidden: cancel the redirect
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) window.clearTimeout(timer);
    },
    { once: true }
  );

  window.location.href = swishLink;
}

export function Donation() {
  const { t } = useLanguage();

  return (
    <section className="donation">
      <div className="donation-content">
        <h2>{t.home.donation.title}</h2>
        <p>{t.home.donation.text}</p>

        <a className="donation-button" href={swishLink} onClick={openSwish}>
          <img src="/swish.png" alt="Swish" />
        </a>

        <img className="donation-qr" src="/swish-qr.svg" alt="Swish QR" />

        <p className="donation-swish">
          <strong>{SWISH_DISPLAY}</strong>
        </p>
        <p className="donation-hint">{t.home.donation.hint}</p>
      </div>
    </section>
  );
}
