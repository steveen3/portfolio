"use client";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import s from "./Education.module.css";

export default function Education() {
  const { t } = useLang();
  const head = useReveal();
  const list = useReveal();
  return (
    <section id="education">
      <div className="container">
        <div ref={head} className="reveal">
          <span className="eyebrow">{t.education.eyebrow}</span>
          <h2 className="section-title">
            {t.education.title} <span className="gradient-text">{t.education.titleAccent}</span>
          </h2>
        </div>
        <div ref={list} className={`reveal ${s.grid}`}>
          {t.education.items.map((e, i) => (
            <article key={e.school} className={`glass ${s.card} ${i === 0 ? s.main : ""}`}>
              <div className={s.top}>
                <span className={s.cap}>
                  <i className={`pi ${i === 0 ? "pi-graduation-cap" : "pi-book"}`} />
                </span>
                <span className={s.period}>{e.period}</span>
              </div>
              <h3 className={s.degree}>{e.degree}</h3>
              <p className={s.school}>{e.school}</p>
              {e.note && (
                <p className={s.note}>
                  <i className="pi pi-star-fill" /> {e.note}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
