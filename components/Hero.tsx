"use client";
import dynamic from "next/dynamic";
import { Button } from "primereact/button";
import { useLang } from "@/lib/LangProvider";
import Tilt from "./Tilt";
import s from "./Hero.module.css";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <section id="home" className={s.hero}>
      <div className={s.scene} aria-hidden="true"><Scene3D /></div>
      <div className={s.glow} aria-hidden="true" />
      <div className={`container ${s.grid}`}>
        <div className={s.text}>
          <span className={`${s.badge} ${s.in}`} style={{ animationDelay: ".05s" }}>
            <i className={`pi pi-circle-fill ${s.dot}`} aria-hidden="true" /> {h.available}
          </span>
          <p className={`${s.hello} ${s.in}`} style={{ animationDelay: ".15s" }}>{h.hello}</p>
          <h1 className={`gradient-text ${s.name} ${s.in}`} style={{ animationDelay: ".25s" }}>{h.name}</h1>
          <h2 className={`${s.role} ${s.in}`} style={{ animationDelay: ".35s" }}>{h.role}</h2>
          <p className={`${s.tagline} ${s.in}`} style={{ animationDelay: ".45s" }}>{h.tagline}</p>
          <div className={`${s.actions} ${s.in}`} style={{ animationDelay: ".55s" }}>
            <Button label={h.cta1} icon="pi pi-envelope" aria-label={h.cta1} onClick={() => go("contact")} className={s.btnPrimary} />
            <Button label={h.cta2} icon="pi pi-arrow-right" iconPos="right" outlined aria-label={h.cta2} onClick={() => go("projects")} className={s.btnOutline} />
          </div>
          <ul className={`${s.stats} ${s.in}`} style={{ animationDelay: ".65s" }}>
            {h.stats.map((x) => (
              <li key={x.l} className="glass">
                <strong className="gradient-text">{x.v}</strong>
                <span>{x.l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${s.portraitWrap} ${s.in}`} style={{ animationDelay: ".3s" }}>
          <div className={s.halo} aria-hidden="true" />
          <Tilt className={s.tilt} max={12}>
            <div className={s.frame}>
              <div className={s.frameInner}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photo.jpg" alt={h.name} className={s.photo} width={480} height={600} />
              </div>
            </div>
            <span className={`${s.chip} ${s.c1}`}>.NET</span>
            <span className={`${s.chip} ${s.c2}`}>Azure</span>
            <span className={`${s.chip} ${s.c3}`}>React</span>
          </Tilt>
        </div>
      </div>

      <a href="#about" className={s.scroll} aria-label={h.scroll}>
        <span>{h.scroll}</span>
        <span className={s.mouse}><span className={s.wheel} /></span>
      </a>
    </section>
  );
}
