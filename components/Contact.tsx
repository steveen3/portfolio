"use client";
import { useState, FormEvent } from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import { useLang } from "@/lib/LangProvider";
import { useReveal } from "@/lib/useReveal";
import s from "./Contact.module.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact_info;
  const head = useReveal();
  const left = useReveal();
  const right = useReveal<HTMLFormElement>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Portfolio – ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const rows: { icon: string; label: string; value: string; href: string; btn: string }[] = [
    { icon: "pi-envelope", label: t.contact.email, value: c.email, href: `mailto:${c.email}`, btn: "pi-send" },
    { icon: "pi-phone", label: "Tel", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}`, btn: "pi-phone" },
    { icon: "pi-mobile", label: "Tel", value: c.phone2, href: `tel:${c.phone2.replace(/\s/g, "")}`, btn: "pi-phone" },
    { icon: "pi-linkedin", label: "LinkedIn", value: c.linkedin.replace("https://", ""), href: c.linkedin, btn: "pi-external-link" },
  ];

  return (
    <section id="contact">
      <div className="container">
        <div ref={head} className="reveal">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">
            {t.contact.title} <span className="gradient-text">{t.contact.titleAccent}</span>
          </h2>
        </div>
        <div className={s.layout}>
          <div ref={left} className="reveal">
            <p className={s.intro}>{t.contact.intro}</p>
            <h3 className={s.infoTitle}>{t.contact.info}</h3>
            <ul className={s.list}>
              {rows.map((r) => (
                <li key={r.value} className={`glass ${s.row}`}>
                  <span className={s.ico}><i className={`pi ${r.icon}`} /></span>
                  <span className={s.txt}>
                    <small>{r.label}</small>
                    <b>{r.value}</b>
                  </span>
                  <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={`${r.label} ${r.value}`}>
                    <Button icon={`pi ${r.btn}`} rounded outlined type="button" tabIndex={-1} />
                  </a>
                </li>
              ))}
              <li className={`glass ${s.row}`}>
                <span className={s.ico}><i className="pi pi-map-marker" /></span>
                <span className={s.txt}><b>{c.location}</b></span>
              </li>
            </ul>
            <p className={s.avail}><i className="pi pi-clock" /> {t.contact.availability}</p>
          </div>

          <form ref={right} className={`glass reveal ${s.form}`} onSubmit={submit}>
            <span className="p-float-label">
              <InputText id="c-name" value={name} onChange={(e) => setName(e.target.value)} required className={s.field} />
              <label htmlFor="c-name">{t.contact.name}</label>
            </span>
            <span className="p-float-label">
              <InputText id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={s.field} />
              <label htmlFor="c-email">{t.contact.email}</label>
            </span>
            <span className="p-float-label">
              <InputTextarea id="c-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={6} required autoResize className={s.field} />
              <label htmlFor="c-msg">{t.contact.message}</label>
            </span>
            <Button type="submit" label={t.contact.send} icon="pi pi-send" iconPos="right" className={s.send} />
            {sent && <Message severity="success" text={t.contact.sent} />}
          </form>
        </div>
      </div>
    </section>
  );
}
