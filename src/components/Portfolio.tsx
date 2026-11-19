"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Code2, Copy, GraduationCap, Globe2, Github, Heart, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, MessageCircle, Sparkles, Layers3 } from "lucide-react";
import { content, type Locale } from "@/data/content";

type Theme = "dark" | "light";
const links = { github: "https://github.com/Mohammed-Shamaa", linkedin: "https://www.linkedin.com/in/mohammed-sham3a", email: "mailto:mohammedmomen177@gmail.com", whatsapp: "https://wa.me/972597744476" };
const sections = ["about", "skills", "projects", "experience", "education", "contact"] as const;
const icons = [Code2, Layers3, Sparkles, BriefcaseBusiness, Heart, MessageCircle];

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className={`social-links${compact ? " compact" : ""}`} aria-label="Social links">
    <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
    <a href={links.email} aria-label="Email"><Mail size={18} /></a>
    <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
  </div>;
}

function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-line" />{label}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("about");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const t = content[locale];
  const rtl = locale === "ar";
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const savedLocale = localStorage.getItem("portfolio-locale");
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-locale", locale);
    localStorage.setItem("portfolio-theme", theme);
  }, [locale, theme]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-28% 0px -62% 0px" });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const reveals = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); reveals.unobserve(entry.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => reveals.observe(el));
    return () => { observer.disconnect(); reveals.disconnect(); };
  }, [locale]);

  function switchLocale() { setLocale((value) => value === "en" ? "ar" : "en"); setMobileOpen(false); }
  async function copyEmail() { try { await navigator.clipboard.writeText("mohammedmomen177@gmail.com"); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { window.location.href = links.email; } }
  function submitForm(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`); const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`); window.location.href = `mailto:mohammedmomen177@gmail.com?subject=${subject}&body=${body}`; setSent(true); }

  return <>
    <a className="skip-link" href="#main">{t.ui.skip}</a>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Mohammed Shamaa home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">Mohammed<span> Shamaa</span></span></a>
      <nav className={`nav-links${mobileOpen ? " open" : ""}`} aria-label="Main navigation">
        {sections.map((id, i) => <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setMobileOpen(false)}>{t.nav[id]}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button language-button" onClick={switchLocale} aria-label={t.ui.language}><Globe2 size={17} /><span>{rtl ? "EN" : "عربي"}</span></button>
        <button className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t.ui.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
        <button className="icon-button menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? t.ui.close : t.ui.menu}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </header>

    <main id="main">
      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" />{t.hero.eyebrow}</span>
          <h1>{t.hero.title.split(" ").slice(0, -1).join(" ")} <span className="gradient-text">{t.hero.title.split(" ").slice(-1)}</span></h1>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">{t.hero.projects}<Arrow size={17} /></a><a className="button button-secondary" href="#contact">{t.hero.contact}</a></div>
          <div className="hero-meta"><span><BriefcaseBusiness size={15} />{t.hero.experience}</span><span><MapPin size={15} />{t.hero.location}</span></div>
        </div>
        <div className="hero-visual" aria-label="Portrait of Mohammed Shamaa">
          <div className="portrait-halo" /><div className="portrait-frame"><Image src="/images/mohammed-shamaa.jpg" alt="Mohammed M.M. Shamaa" fill priority sizes="(max-width: 760px) 70vw, 380px" className="portrait-image" /></div>
          <div className="float-card float-card-top"><span className="float-icon"><Code2 size={18} /></span><span><b>Full-stack</b><small>Developer</small></span></div>
          <div className="float-card float-card-bottom"><span className="float-icon cyan"><Sparkles size={18} /></span><span><b>AI-powered</b><small>Product builder</small></span><span className="float-pulse" /></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="visual-caption"><span className="caption-line" />{t.hero.location}</div>
        </div>
        <a className="scroll-cue" href="#about"><span><ArrowDown size={15} /></span><small>SCROLL TO EXPLORE</small></a>
      </section>

      <section id="about" className="section section-wrap about-section"><Reveal><SectionHeading label={t.about.label} title={t.about.title} /></Reveal>
        <div className="about-grid"><Reveal className="about-copy"><p>{t.about.body}</p><div className="stats-row">{t.about.stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></Reveal>
          <Reveal className="what-card"><span className="card-kicker"><Sparkles size={15} />{t.about.what}</span><ul>{t.about.items.map((item, i) => { const Icon = icons[i]; return <li key={item}><span className="list-icon"><Icon size={16} /></span>{item}<ArrowUpRight size={15} className="list-arrow" /></li>; })}</ul></Reveal></div>
      </section>

      <section id="skills" className="section section-wrap skills-section"><Reveal><SectionHeading label={t.skills.label} title={t.skills.title} intro={t.skills.intro} /></Reveal><div className="skills-grid">{t.skills.groups.map((group, i) => { const Icon = icons[i]; return <Reveal key={group.name} className="skill-card"><span className="skill-icon"><Icon size={19} /></span><h3>{group.name}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></Reveal>; })}</div></section>

      <section id="projects" className="section section-wrap projects-section"><Reveal><SectionHeading label={t.projects.label} title={t.projects.title} intro={t.projects.intro} /></Reveal><div className="project-list">{t.projects.cards.map((project, i) => <Reveal key={project.name} className={`project-card project-${i + 1}`}><div className="project-preview"><div className="preview-top"><span className="preview-dots"><i /><i /><i /></span><span className="preview-label">{project.category}</span></div><div className="preview-content"><div className="preview-orb" /><div className="project-logo"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 70vw, 280px" /></div><span className="preview-index">0{i + 1}</span></div><div className="preview-bottom"><span>{project.arabic}</span><span className="preview-line" /><span>PRODUCT / 2026</span></div></div><div className="project-info"><span className="eyebrow"><span className="eyebrow-line" />0{i + 1} / FEATURED PROJECT</span><h3>{project.name}</h3><p>{project.desc}</p><p className="project-detail">{project.detail}</p><div className="tag-list project-tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">{i === 2 ? t.projects.studio : t.projects.live}<ArrowUpRight size={17} /></a></div></Reveal>)}</div></section>

      <section id="experience" className="section section-wrap experience-section"><Reveal><SectionHeading label={t.experience.label} title={t.experience.title} /></Reveal><div className="timeline">{t.experience.roles.map((role, i) => <Reveal key={role.title} className="timeline-item"><div className="timeline-marker"><span>{i === 0 ? <BriefcaseBusiness size={17} /> : <GraduationCap size={17} />}</span></div><article className="timeline-card"><div className="timeline-head"><div><h3>{role.title}</h3><p className="company">{role.url ? <a href={role.url} target="_blank" rel="noopener noreferrer">{role.company}<ArrowUpRight size={13} /></a> : role.company}</p></div><span className="date-pill">{role.dates}</span></div><span className="role-location"><MapPin size={14} />{role.location}</span><ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul></article></Reveal>)}</div></section>

      <section id="education" className="section section-wrap education-section"><Reveal><SectionHeading label={t.education.label} title={t.education.title} /></Reveal><div className="education-grid"><Reveal className="education-card"><span className="education-icon"><GraduationCap size={22} /></span><span className="eyebrow">{t.education.years}</span><h3>{t.education.degree}</h3><p>{t.education.university}</p><div className="coursework"><b>{t.education.coursework}</b><span>{t.education.subjects}</span></div></Reveal><Reveal className="languages-card"><span className="education-icon"><Globe2 size={21} /></span><h3>{t.education.languages}</h3><div className="language-row"><span>{t.education.arabic}<small>{t.education.native}</small></span><b>ع</b></div><div className="language-row"><span>{t.education.english}<small>{t.education.professional}</small></span><b>EN</b></div></Reveal></div></section>

      <section id="contact" className="section section-wrap contact-section"><Reveal><SectionHeading label={t.contact.label} title={t.contact.title} intro={t.contact.intro} /></Reveal><div className="contact-grid"><Reveal className="contact-details"><div className="contact-method"><span className="contact-icon"><Mail size={18} /></span><span><small>{t.contact.email}</small><a href={links.email}>mohammedmomen177@gmail.com</a></span><button className="copy-button" onClick={copyEmail} aria-label={t.contact.copy}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied && <span>{t.contact.copied}</span>}</button></div><a className="contact-method" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><MessageCircle size={18} /></span><span><small>{t.contact.whatsapp}</small><b>+972 59 774 4476</b></span><ArrowUpRight size={17} /></a><a className="contact-method" href={links.linkedin} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Linkedin size={18} /></span><span><small>{t.contact.linkedin}</small><b>mohammed-sham3a</b></span><ArrowUpRight size={17} /></a><a className="contact-method" href={links.github} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Github size={18} /></span><span><small>{t.contact.github}</small><b>Mohammed-Shamaa</b></span><ArrowUpRight size={17} /></a><div className="contact-method"><span className="contact-icon"><MapPin size={18} /></span><span><small>{t.contact.location}</small><b>{t.contact.locationValue}</b></span></div><a className="button button-secondary cv-button" href="/cv.pdf" download>{t.contact.cv}<ArrowDown size={16} /></a><p className="cv-note">{t.contact.cvNote}</p></Reveal>
        <Reveal className="contact-form-wrap"><h3>{t.contact.formTitle}</h3><form onSubmit={submitForm}><label>{t.contact.name}<input required maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>{t.contact.yourEmail}<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>{t.contact.message}<textarea required rows={5} maxLength={4000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label><button className="button button-primary" type="submit">{t.contact.send}<Arrow size={17} /></button>{sent && <span className="form-note" role="status">{rtl ? "تم فتح تطبيق البريد لإرسال رسالتك." : "Your email app is ready with your message."}</span>}</form></Reveal></div></section>
    </main>
    <footer className="site-footer section-wrap"><a href="#top" className="brand footer-brand"><span className="brand-mark">M<span>.</span></span><span className="brand-name">Mohammed<span> Shamaa</span></span></a><span className="footer-copy">© 2026 Mohammed M.M. Shamaa · {t.footer.rights}</span><SocialLinks compact /><a href="#top" className="back-top">{t.footer.top}<Arrow size={15} /></a></footer>
    {mobileOpen && <button className="menu-backdrop" onClick={() => setMobileOpen(false)} aria-label={t.ui.close} />}
  </>;
}
