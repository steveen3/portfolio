"use client";
import { ReactNode } from "react";
import { Chip } from "primereact/chip";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import Tilt from "./Tilt";
import styles from "./Skills.module.css";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Skills() {
  const { t } = useLang();
  const s = t.skills;
  return (
    <section id="skills">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{s.eyebrow}</span>
          <h2 className="section-title">
            {s.title} <span>{s.titleAccent}</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          {s.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 100}>
              <Tilt className={`glass ${styles.card}`} max={6}>
                <div className={styles.head}>
                  <span className={styles.icon}>
                    <i className={`pi ${g.icon}`} />
                  </span>
                  <h3 className={styles.title}>{g.title}</h3>
                </div>
                <div className={styles.chips}>
                  {g.items.map((it) => (
                    <Chip key={it} label={it} className={styles.chip} />
                  ))}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
