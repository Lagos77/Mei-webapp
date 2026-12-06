import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { useLanguage } from "~/i18n/LanguageContext";
import { LanguageMenu } from "./LanguageMenu";
import "./Topbar.css";

export function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="topbar">
      <a className="topbar-brand" href="#">
      <img src="/logo.svg" alt="" />
        MEI Stockholm
      </a>

      <div className="topbar-right">
        <nav className={`topbar-nav${menuOpen ? " open" : ""}`}>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>
            {t.topbar.contact}
          </a>
        </nav>

        <LanguageMenu />

        <button
          type="button"
          className="topbar-toggle"
          aria-label={menuOpen ? t.topbar.closeMenu : t.topbar.openMenu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
