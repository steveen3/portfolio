"use client";
import { ReactNode, useEffect, useState } from "react";
import { Timeline } from "primereact/timeline";
import { Tag } from "primereact/tag";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import styles from "./Experience.module.css";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export default function Experience() {
  const { t } = useLang();
  const e = t.experience;
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const marker = () => <span className={styles.marker} />;

  const item = (it: (typeof e.items)[number]) => (
    <Reveal>
      <article className={`glass ${styles.card}`}>
        <Tag value={it.period} className={styles.period} icon="pi pi-calendar" />
        <h3 className={styles.role}>{it.role}</h3>
        <div className={styles.meta}>
          <span><i className="pi pi-building" /> {it.company}</span>
          <span><i className="pi pi-map-marker" /> {it.place}</span>
        </div>
        {it.summary && <p className={styles.summary}>{it.summary}</p>}
        <ul className={styles.points}>
          {it.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className={styles.tags}>
          {it.tags.map((tg) => (
            <Tag key={tg} value={tg} className={styles.tech} />
          ))}
        </div>
      </article>
    </Reveal>
  );

  return (
    <section id="experience">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{e.eyebrow}</span>
          <h2 className="section-title">
            {e.title} <span>{e.titleAccent}</span>
          </h2>
        </Reveal>

        <Timeline
          value={e.items}
          align={desktop ? "alternate" : "left"}
          className={`${styles.timeline} ${desktop ? "" : styles.mobile}`}
          marker={marker}
          content={item}
        />
      </div>
    </section>
  );
}
