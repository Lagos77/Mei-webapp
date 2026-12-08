import { LANGS, useLanguage, type Lang } from "~/i18n/LanguageContext";
import { Dropdown } from "../Dropdown/Dropdown";
import "./LanguageMenu.css";

const names: Record<Lang, string> = {
  es: "Español",
  sv: "Svenska",
  en: "English",
};

type Props = {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export function LanguageMenu({ open, onToggle, onClose }: Props) {
  const { lang, setLang } = useLanguage();

  function choose(next: Lang) {
    setLang(next);
    onClose();
  }

  return (
    <div className="language-menu">
      <button
        type="button"
        className="language-toggle"
        aria-expanded={open}
        onClick={onToggle}
      >
        {names[lang]}
      </button>

      <Dropdown as="ul" open={open} className="language-list">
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
      </Dropdown>
    </div>
  );
}
