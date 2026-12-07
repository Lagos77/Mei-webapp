import { FaYoutube, FaFacebook, FaInstagram, FaSpotify } from "react-icons/fa6";
import { useLanguage } from "~/i18n/LanguageContext";
import { useIsLive } from "~/hooks/useIsLive";
import "./Social.css";

const links = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@MisionEvangelicaInternacional",
    icon: <FaYoutube />,
    live: true,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/p/Misi%C3%B3n-Evang%C3%A9lica-Internacional-MEI-Stockholm-100068344210689/",
    icon: <FaFacebook />,
    live: true,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/misionevangelicainternacional_/",
    icon: <FaInstagram />,
  },
  {
    name: "Spotify",
    href: "https://open.spotify.com/show/3Cz02ShoxkpCNS0U81sEPc?si=RvSLime6Soyqg6YTW9s0jw&utm_source=copy-link",
    icon: <FaSpotify />,
  },
  {
    name: "MEI Youth",
    href: "https://www.instagram.com/mei.sthlm/",
    icon: <img src="/youth.svg" alt="" />,
  },
];

export function Social() {
  const { t } = useLanguage();
  const isLive = useIsLive();

  return (
    <section id="siguenos" className="social">
      <h2>{t.home.social.title}</h2>

      <div className="social-links">
        {links.map(({ name, href, icon, live }) => (
          <a
            key={name}
            className={`social-link social-${name.toLowerCase()}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-icon">{icon}</span>
            <span className="social-label">{name}</span>
            {live && isLive && <span className="social-live">LIVE!</span>}
          </a>
        ))}
      </div>
    </section>
  );
}
