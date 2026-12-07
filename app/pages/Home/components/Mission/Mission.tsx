import { useLanguage } from "~/i18n/LanguageContext";
import "./Mission.css";

const STRAND_A = "M64 8H34C22 8 20 14 20 34V64";
const STRAND_B = "M8 64V34C8 22 14 20 34 20H64";

function Braid({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  return (
    <svg
      className={`corner corner-${position}`}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <path className="braid-line" d={STRAND_A} />
      <path className="braid-core" d={STRAND_A} />
      <path className="braid-gap" d={STRAND_B} />
      <path className="braid-line" d={STRAND_B} />
      <path className="braid-core" d={STRAND_B} />
    </svg>
  );
}

export function Mission() {
  const { t } = useLanguage();

  return (
    <section id="mision" className="mission">
      <div className="mission-content">
        <Braid position="tl" />
        <Braid position="tr" />
        <Braid position="bl" />
        <Braid position="br" />

        <h2>{t.home.mission.title}</h2>
        {t.home.mission.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
