"use client";
import type { PointerEvent } from "react";
import { Tag } from "primereact/tag";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import Tilt from "./Tilt";
import s from "./Projects.module.css";

function glow(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Projects() {
  const { t } = useLang();
  const head = useReveal();
  const grid = useReveal();
  return (
    <section id="projects">
      <div className="container">
        <div ref={head} className="reveal">
          <span className="eyebrow">{t.projects.eyebrow}</span>
          <h2 className="section-title">
            {t.projects.title} <span className="gradient-text">{t.projects.titleAccent}</span>
          </h2>
        </div>
        <div ref={grid} className={`reveal ${s.grid}`}>
          {t.projects.items.map((p, i) => (
            <Tilt key={p.title} max={14} className={s.tilt} style={{ transitionDelay: `${i * 40}ms` }}>
              <article className={`glass ${s.card}`} onPointerMove={glow}>
                <div className={s.shine} aria-hidden="true" />
                <div className={s.icon}>
                  <i className={`pi ${p.icon}`} />
                </div>
                <h3 className={s.title}>{p.title}</h3>
                <p className={s.desc}>{p.desc}</p>
                <div className={s.tags}>
                  {p.tags.map((tag) => (
                    <Tag key={tag} value={tag} className={s.tag} />
                  ))}
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
