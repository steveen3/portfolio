"use client";
import { ReactNode } from "react";
import { ProgressBar } from "primereact/progressbar";
import { Chip } from "primereact/chip";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import Tilt from "./Tilt";
import styles from "./About.module.css";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{a.eyebrow}</span>
          <h2 className="section-title">
            {a.title} <span>{a.titleAccent}</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.text}>
            <p>{a.p1}</p>
            <p>{a.p2}</p>

            <h3 className={styles.sub}>{a.langsTitle}</h3>
            <div className={styles.langs}>
              {a.langs.map((l) => (
                <div key={l.n} className={styles.lang}>
                  <div className={styles.langHead}>
                    <strong>{l.n}</strong>
                    <span>{l.lvl}</span>
                  </div>
                  <ProgressBar value={l.pct} showValue={false} className={styles.bar} />
                </div>
              ))}
            </div>

            <h3 className={styles.sub}>{a.interestsTitle}</h3>
            <div className={styles.chips}>
              {a.interests.map((i) => (
                <Chip key={i} label={i} className={styles.chip} />
              ))}
            </div>
          </Reveal>

          <div className={styles.facts}>
            {a.facts.map((f, i) => (
              <Reveal key={f.l} delay={i * 100}>
                <Tilt className={`glass ${styles.fact}`}>
                  <span className={styles.icon}>
                    <i className={`pi ${f.icon}`} />
                  </span>
                  <span className={styles.label}>{f.l}</span>
                  <strong className={styles.value}>{f.v}</strong>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
