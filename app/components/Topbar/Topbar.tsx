import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { Dropdown } from "~/components/Dropdown/Dropdown";
import { useLanguage } from "~/i18n/LanguageContext";
import { LanguageMenu } from "./LanguageMenu";
import "./Topbar.css";

type OpenMenu = "nav" | "language" | null;

export function Topbar() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const menuOpen = openMenu === "nav";
  const { t } = useLanguage();

  function toggle(menu: "nav" | "language") {
    setOpenMenu(openMenu === menu ? null : menu);
  }

  useEffect(() => {
    if (!openMenu) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rightRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openMenu]);

  return (
    <header className="topbar">
      <a className="topbar-brand" href="#">
        <img src="/logo.svg" alt="" />
        MEI Stockholm
      </a>

      <div className="topbar-right" ref={rightRef}>
        <Dropdown as="nav" open={menuOpen} className="topbar-nav">
          <a href="#contacto" onClick={() => setOpenMenu(null)}>
            {t.topbar.contact}
          </a>
        </Dropdown>

        <LanguageMenu
          open={openMenu === "language"}
          onToggle={() => toggle("language")}
          onClose={() => setOpenMenu(null)}
        />

        <button
          type="button"
          className="topbar-toggle"
          aria-label={menuOpen ? t.topbar.closeMenu : t.topbar.openMenu}
          aria-expanded={menuOpen}
          onClick={() => toggle("nav")}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
