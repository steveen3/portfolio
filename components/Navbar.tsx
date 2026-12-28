"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/LangProvider";
import s from "./Navbar.module.css";

const IDS = ["about", "skills", "experience", "projects", "education", "contact"] as const;

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = ["home", ...IDS].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);

  const Lang = (
    <div className={s.lang} role="group" aria-label="Language / Langue">
      {(["fr", "en"] as const).map((l, i) => (
        <span key={l} style={{ display: "contents" }}>
          {i > 0 && <span className={s.sep} aria-hidden="true">|</span>}
          <button type="button" className={`${s.langBtn} ${lang === l ? s.langOn : ""}`} aria-pressed={lang === l}
            aria-label={l === "fr" ? "Français" : "English"} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
        </span>
      ))}
    </div>
  );

  return (
    <header className={`${s.bar} ${scrolled ? s.scrolled : ""}`}>
      <div className={s.progress} style={{ width: `${progress}%` }} role="progressbar" aria-label="Scroll progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} />
      <div className={`container ${s.inner}`}>
        <a href="#home" className={s.logo} aria-label="Steveen Dongmo — Home">SD<span className={s.logoDot} /></a>
        <nav className={s.links} aria-label="Navigation principale">
          {IDS.map((id) => (
            <a key={id} href={`#${id}`} className={`${s.link} ${active === id ? s.active : ""}`} aria-current={active === id ? "true" : undefined}>{t.nav[id]}</a>
          ))}
        </nav>
        <div className={s.right}>
          {Lang}
          <button type="button" className={s.burger} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <i className={`pi ${open ? "pi-times" : "pi-bars"}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={`${s.overlay} ${open ? s.overlayOn : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="mobile-menu" className={`${s.panel} ${open ? s.panelOn : ""}`} aria-hidden={!open} aria-label="Menu">
        <nav className={s.panelNav}>
          {IDS.map((id) => (
            <a key={id} href={`#${id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={`${s.panelLink} ${active === id ? s.active : ""}`}>{t.nav[id]}</a>
          ))}
        </nav>
      </aside>
    </header>
  );
}
