"use client";
import { useLang } from "@/lib/LangProvider";
import s from "./Footer.module.css";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className={s.footer}>
      <div className={`container ${s.inner}`}>
        <div className={s.text}>
          <span>© {new Date().getFullYear()} <b>{t.hero.name}</b>. {t.footer.rights}</span>
          <small>{t.footer.built}</small>
        </div>
        <a href="#top" className={s.top} aria-label="Top">
          <i className="pi pi-arrow-up" />
        </a>
      </div>
    </footer>
  );
}
