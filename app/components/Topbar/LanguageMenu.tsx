import { useState } from "react";
import { FaLanguage } from "react-icons/fa6";
import { LANGS, useLanguage, type Lang } from "~/i18n/LanguageContext";
import "./LanguageMenu.css";

const names: Record<Lang, string> = {
  es: "Español",
  sv: "Svenska",
  en: "English",
};

export function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  function choose(next: Lang) {
    setLang(next);
    setOpen(false);
  }

  return (
    <div className="language-menu">
      <button
        type="button"
        className="language-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {names[lang]}
      </button>

      {open && (
        <ul className="language-list">
          {LANGS.map((l) => (
            <li key={l}>
              <button
                type="button"
                className={l === lang ? "active" : ""}
                onClick={() => choose(l)}
              >
                {names[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
