import { useLanguage } from "~/i18n/LanguageContext";
import { useIsLive } from "~/hooks/useIsLive";
import "./Hero.css";

export function Hero() {
  const { t } = useLanguage();
  const isLive = useIsLive();

  return (
    <section className="hero">
      <img className="hero-image" src="/hero.jpg" alt="" fetchPriority="high" />

      <div className="hero-content">
        <h1 className="hero-title">
          Misión
          <br className="hero-break" /> Evangélica
          <br />
          Internacional
        </h1>
        <div className="hero-center">
          <p>{t.home.hero.tagline}</p>
          <p className="home-service">{t.home.hero.service}</p>
          <div className="hero-buttons">
            {isLive ? (
              <a className="hero-button hero-button-live" href="#siguenos">
                {t.home.hero.watchLive}
              </a>
            ) : (
              <button type="button" className="hero-button" disabled>
                {t.home.hero.watchLive}
              </button>
            )}
            <a className="hero-button" href="#contacto">
              {t.home.hero.visitUs}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
