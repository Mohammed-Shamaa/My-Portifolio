"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Workflow, Check, Code2, Copy, GraduationCap, Globe2, Github, Heart, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, MessageCircle, Sparkles, Layers3 } from "lucide-react";
import { content, type Locale } from "@/data/content";

import { Intro, portrait } from "./Intro";
const technology = [
  { name: "Next.js" },
  { name: "React" },
  { name: "n8n", automation: true },
  { name: "TypeScript" },
  { name: "ASP.NET Core" },
  { name: "Playwright", automation: true },
  { name: "C#" },
];
type Theme = "dark" | "light";
const links = { github: "https://github.com/Mohammed-Shamaa", linkedin: "https://www.linkedin.com/in/mohammed-sham3a", email: "mailto:mohammedmomen177@gmail.com", whatsapp: "https://wa.me/972597744476" };
const sections = ["top", "about", "experience", "projects", "skills", "education", "contact"] as const;
const icons = [Code2, Layers3, Sparkles, BriefcaseBusiness, Heart, Workflow, MessageCircle];

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className={`social-links${compact ? " compact" : ""}`} aria-label="Social links">
    <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
    <a href={links.email} aria-label="Email"><Mail size={18} /></a>
    <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
  </div>;
}

function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  const words = title.split(" ");
  const split = Math.ceil(words.length / 2);
  const first = words.slice(0, split).join(" ");
  const rest = words.slice(split).join(" ");
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-line" />{label}</span><h2><span>{first}</span> <strong>{rest}</strong></h2>{intro && <p>{intro}</p>}</div>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [phrase, setPhrase] = useState(0);
  const [filter, setFilter] = useState("all");
  const [detail, setDetail] = useState<number | null>(null);
  const [expertise, setExpertise] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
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
    const reveals = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        reveals.unobserve(entry.target);
      }
    }), { threshold: .15 });
    document.documentElement.classList.add("enhanced");
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => reveals.observe(el));
    return () => reveals.disconnect();
  }, [locale, filter]);

  useEffect(() => {
    const root = document.documentElement;
    const nodes = sections.map((id) => document.getElementById(id));
    const timeline = document.querySelector<HTMLElement>(".timeline");
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const progress = Math.min(1, y / Math.max(1, root.scrollHeight - window.innerHeight));
      root.style.setProperty("--progress", String(progress));
      root.style.setProperty("--glow-shift", (progress * 65) + "px");
      root.toggleAttribute("data-scrolled", y > 40);
      root.toggleAttribute("data-back-top", y > window.innerHeight * .8);
      const current = nodes.reduce((index, node, position) => node && node.getBoundingClientRect().top <= window.innerHeight * .35 ? position : index, 0);
      setActive(sections[current]);
      if (timeline) {
        const box = timeline.getBoundingClientRect();
        timeline.style.setProperty("--timeline-progress", String(Math.max(0, Math.min(1, (window.innerHeight * .7 - box.top) / Math.max(1, box.height)))));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [filter, locale]);

  useEffect(() => {
    const menu = nav.current;
    if (!menu) return;
    const place = () => {
      const item = menu.querySelector<HTMLElement>(".active");
      if (!item) return;
      menu.style.setProperty("--pill-x", item.offsetLeft + "px");
      menu.style.setProperty("--pill-width", item.offsetWidth + "px");
    };
    place();
    const resize = new ResizeObserver(place);
    menu.querySelectorAll("a").forEach((item) => resize.observe(item));
    return () => resize.disconnect();
  }, [active, locale, mobileOpen]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.documentElement.hasAttribute("data-intro")) setPhrase((current) => (current + 1) % 3);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [mobileOpen]);

  useEffect(() => {
    if (detail !== null && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [detail]);

  function switchLocale() { setLocale((value) => value === "en" ? "ar" : "en"); setMobileOpen(false); }
  async function copyEmail() { try { await navigator.clipboard.writeText("mohammedmomen177@gmail.com"); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { window.location.href = links.email; } }
  function submitForm(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`); const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`); window.location.href = `mailto:mohammedmomen177@gmail.com?subject=${subject}&body=${body}`; setSent(true); }

  const name = rtl ? "محمد مؤمن شمعة" : "Mohammed M.M. Shamaa";
  const lastSpace = name.lastIndexOf(" ");
  const phrases = rtl ? ["تطبيقات ويب قابلة للتوسع", "واجهات API آمنة", "مسارات عمل مؤتمتة"] : ["scalable web applications", "secure REST APIs", "automated workflows"];
  const projectFilters = [["all", rtl ? "الكل" : "All"], ["web", rtl ? "الويب" : "Web"], ["ai", rtl ? "الذكاء الاصطناعي" : "AI"], ["saas", rtl ? "البرمجيات السحابية" : "SaaS"], ["automation", rtl ? "الأتمتة" : "Automation"]];
  const skillSet = [...new Set(t.skills.groups.flatMap((group) => group.items))];
  const selectedProject = detail === null ? null : t.projects.cards[detail];
  const projectAction = (url: string, index: number) => url.startsWith("https://github.com/") ? (rtl ? "عرض الكود" : "View source") : index === 2 ? t.projects.studio : t.projects.live;
  return <>
    <Intro name={name} role={t.hero.eyebrow} skip={rtl ? "تجاوز المقدمة" : "Skip intro"} />
    <div className="scroll-progress" aria-hidden="true" />
    <a className="skip-link" href="#main">{t.ui.skip}</a>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Mohammed Shamaa home"><Image className="brand-avatar" src={portrait} width={35} height={35} alt="" /><span className="brand-name">{name}</span></a>
      <nav ref={nav} id="portfolio-nav" className={`nav-links${mobileOpen ? " open" : ""}`} aria-label="Main navigation">
        <span className="nav-pill" aria-hidden="true" />{sections.map((id) => <a key={id} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined} href={`#${id}`} onClick={() => setMobileOpen(false)}>{id === "top" ? (rtl ? "الرئيسية" : "Home") : t.nav[id]}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button language-button" onClick={switchLocale} aria-label={t.ui.language}><Globe2 size={17} /><span>{rtl ? "EN" : "عربي"}</span></button>
        <button className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t.ui.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
        <a className="header-contact button" href="#contact">{t.hero.contact}<ArrowUpRight size={14} /></a>
        <button className="icon-button menu-button" aria-controls="portfolio-nav" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? t.ui.close : t.ui.menu}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </header>

    <main id="main" onPointerMove={(event) => {
      if (event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(".skill-card,.project-card,.timeline-card,.what-card,.contact-form-wrap,.contact-method,.education-card,.languages-card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", (event.clientX - box.left) + "px");
      card.style.setProperty("--my", (event.clientY - box.top) + "px");
    }}>
      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" />{t.hero.eyebrow}</span>
          <h1>{name.slice(0, lastSpace)} <span className="gradient-text">{name.slice(lastSpace + 1)}</span></h1>
          <p className="hero-rotation" aria-hidden="true">{rtl ? "أبني" : "I build"} <strong key={phrase}>{phrases[phrase]}</strong></p>
          <p className="hero-tagline">{t.hero.title}</p>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">{t.hero.projects}<Arrow size={17} /></a><a className="button button-secondary" href="/cv.pdf" download><span className="cv-icon"><ArrowDown size={16} /></span>{t.contact.cv}</a></div>
          <div className="hero-meta"><span><BriefcaseBusiness size={15} />{t.hero.experience}</span><span><MapPin size={15} />{t.hero.location}</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-halo" /><div className="portrait-frame"><Image src={portrait} alt="Mohammed M.M. Shamaa" fill priority sizes="(max-width: 760px) 70vw, 380px" className="portrait-image" /></div>
          <ul className="tech-orbits" aria-label={rtl ? "تقنيات أستخدمها" : "Technologies I use"} dir="ltr">
            {technology.map(({ name, automation }, index) => (
              <li className="tech-orbit-track" key={name} style={{ "--orbit-angle": `${index / technology.length}turn` } as CSSProperties}>
                <span className="tech-orbit-anchor">
                  <span className={automation ? "tech-orbit tech-orbit-automation" : "tech-orbit"}>
                    <i aria-hidden="true" />{name}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="float-card float-card-bottom"><span className="float-icon"><Code2 size={18} /></span><span><b>{rtl ? "الخبرة التقنية" : "Core stack"}</b><small>.NET · REST APIs · SQL</small></span></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="visual-caption"><span className="caption-line" />{t.hero.location}</div>
        </div>
        <a className="scroll-cue" href="#about"><span><ArrowDown size={15} /></span><small>{rtl ? "تصفّح المزيد" : "Scroll to explore"}</small></a>
      </section>

      <section id="about" className="section section-wrap about-section"><Reveal><SectionHeading label={t.about.label} title={t.about.title} /></Reveal>
        <div className="about-grid"><Reveal className="about-copy"><p>{t.about.body}</p><div className="stats-row">{t.about.stats.map((stat) => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></Reveal>
          <Reveal className="what-card"><span className="card-kicker"><Sparkles size={15} />{t.about.what}</span><ul>{t.about.items.map((item, i) => { const Icon = icons[i]; return <li key={item}><span className="list-icon"><Icon size={16} /></span>{item}<ArrowUpRight size={15} className="list-arrow" /></li>; })}</ul></Reveal></div>
      </section>

      <section id="experience" className="section section-wrap experience-section"><Reveal><SectionHeading label={t.experience.label} title={t.experience.title} /></Reveal><div className="timeline">{t.experience.roles.map((role, i) => <Reveal key={role.title} className="timeline-item"><div className="timeline-marker"><span>{i === 0 ? <BriefcaseBusiness size={17} /> : <GraduationCap size={17} />}</span></div><article className="timeline-card"><div className="timeline-head"><div><h3>{role.title}</h3><p className="company">{role.url ? <a href={role.url} target="_blank" rel="noopener noreferrer">{role.company}<ArrowUpRight size={13} /></a> : role.company}</p></div><span className="date-pill">{role.dates}</span></div><span className="role-location"><MapPin size={14} />{role.location}</span><ul>{role.points.slice(0, 2).map((point) => <li key={point}>{point}</li>)}</ul>{role.points.length > 2 && <details><summary>{rtl ? "المزيد من المساهمات" : "More contributions"}</summary><ul>{role.points.slice(2).map((point) => <li key={point}>{point}</li>)}</ul></details>}</article></Reveal>)}</div><div className="hero-actions"><a className="button button-primary" href="/cv.pdf" download>{t.contact.cv}<ArrowDown size={16} /></a><a className="button button-secondary" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} /></a></div></section>

      <section id="projects" className="section section-wrap projects-section"><Reveal><SectionHeading label={t.projects.label} title={t.projects.title} intro={t.projects.intro} /></Reveal><div className="filter-pills" aria-label={t.nav.projects}>{projectFilters.map(([id, label]) => <button type="button" key={id} aria-pressed={id === filter} onClick={() => setFilter(id)}>{label}</button>)}</div><div className="project-list">{t.projects.cards.map((project, i) => (filter === "all" || ["web ai", "saas web", "ai web", "ai automation"][i].split(" ").includes(filter)) && <Reveal key={project.name} className={`project-card project-${i + 1}`}><div className="project-preview"><div className="preview-top"><span className="preview-dots"><i /><i /><i /></span><span className="preview-label">{project.category}</span></div><div className="preview-content"><div className="preview-orb" /><div className="project-logo">{project.image ? <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 70vw, 280px" /> : <MessageCircle size={54} aria-hidden="true" />}</div><span className="preview-index">0{i + 1}</span></div><div className="preview-bottom"><span>{project.arabic}</span><span className="preview-line" /><span>{rtl ? "مشروع" : "Project"}</span></div></div><div className="project-info"><span className="eyebrow"><span className="eyebrow-line" />0{i + 1} / {rtl ? "مشروع مختار" : "Selected work"}</span><h3>{project.name}</h3><p>{project.desc}</p><div className="tag-list project-tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">{projectAction(project.url, i)}<ArrowUpRight size={17} /></a><button type="button" className="button button-secondary project-details" onClick={() => setDetail(i)}>{rtl ? "التفاصيل" : "Details"}</button></div></Reveal>)}</div></section>

      <section id="skills" className="section section-wrap skills-section"><Reveal><SectionHeading label={t.skills.label} title={t.skills.title} intro={t.skills.intro} /></Reveal><Reveal className="expertise-panel"><div className="filter-pills" aria-label={t.skills.label}>{t.skills.groups.map((group, index) => <button type="button" key={group.name} aria-pressed={expertise === index} onClick={() => setExpertise(index)}>{group.name}</button>)}</div><div className="tag-list expertise-tags" key={expertise}>{t.skills.groups[expertise].items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></Reveal><div className="skill-count"><strong>{skillSet.length}</strong> {rtl ? "تقنية وممارسة" : "Technologies & practices"}</div><div className="marquee" aria-hidden="true" dir="ltr">{[skillSet.slice(0, Math.ceil(skillSet.length / 2)), skillSet.slice(Math.ceil(skillSet.length / 2))].map((row, index) => <div className="marquee-track" key={index}>{[0, 1].map((copy) => <div key={copy}>{row.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>)}</div>)}</div><div className="skills-grid">{t.skills.groups.map((group, i) => { const Icon = icons[i]; return <Reveal key={group.name} className="skill-card"><span className="skill-icon"><Icon size={19} /></span><h3>{group.name}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></Reveal>; })}</div></section>

      <section id="education" className="section section-wrap education-section"><Reveal><SectionHeading label={t.education.label} title={t.education.title} /></Reveal><div className="education-grid"><Reveal className="education-card"><span className="education-icon"><GraduationCap size={22} /></span><span className="eyebrow">{t.education.years}</span><h3>{t.education.degree}</h3><p>{t.education.university}</p><div className="coursework"><b>{t.education.coursework}</b><span>{t.education.subjects}</span></div></Reveal><Reveal className="languages-card"><span className="education-icon"><Globe2 size={21} /></span><h3>{t.education.languages}</h3><div className="language-row"><span>{t.education.arabic}<small>{t.education.native}</small></span><b>ع</b></div><div className="language-row"><span>{t.education.english}<small>{t.education.professional}</small></span><b>EN</b></div></Reveal></div></section>

      <section id="contact" className="section section-wrap contact-section"><Reveal><SectionHeading label={t.contact.label} title={t.contact.title} intro={t.contact.intro} /></Reveal><div className="contact-grid"><Reveal className="contact-details"><div className="contact-method"><span className="contact-icon"><Mail size={18} /></span><span><small>{t.contact.email}</small><a href={links.email}>mohammedmomen177@gmail.com</a></span><button className="copy-button" onClick={copyEmail} aria-label={t.contact.copy}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied && <span>{t.contact.copied}</span>}</button></div><a className="contact-method" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><MessageCircle size={18} /></span><span><small>{t.contact.whatsapp}</small><b>+972 59 774 4476</b></span><ArrowUpRight size={17} /></a><a className="contact-method" href={links.linkedin} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Linkedin size={18} /></span><span><small>{t.contact.linkedin}</small><b>mohammed-sham3a</b></span><ArrowUpRight size={17} /></a><a className="contact-method" href={links.github} target="_blank" rel="noopener noreferrer"><span className="contact-icon"><Github size={18} /></span><span><small>{t.contact.github}</small><b>Mohammed-Shamaa</b></span><ArrowUpRight size={17} /></a><div className="contact-method"><span className="contact-icon"><MapPin size={18} /></span><span><small>{t.contact.location}</small><b>{t.contact.locationValue}</b></span></div><a className="button button-secondary cv-button" href="/cv.pdf" download>{t.contact.cv}<ArrowDown size={16} /></a></Reveal>
        <Reveal className="contact-form-wrap"><h3>{t.contact.formTitle}</h3><form onSubmit={submitForm}><label>{t.contact.name}<input required maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>{t.contact.yourEmail}<input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>{t.contact.message}<textarea required rows={5} maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /><span className="message-counter">{form.message.length} / 2000</span></label><button className="button button-primary" type="submit">{t.contact.send}<Arrow size={17} /></button>{sent && <span className="form-note" role="status">{rtl ? "تم فتح تطبيق البريد لإرسال رسالتك." : "Your email app is ready with your message."}</span>}</form></Reveal></div></section>
    </main>
    <footer className="site-footer section-wrap"><a href="#top" className="brand footer-brand"><Image className="brand-avatar" src={portrait} width={35} height={35} alt="" /><span className="brand-name">{name}</span></a><div className="footer-links"><div><b>{rtl ? "التنقل" : "Navigate"}</b><a href="#about">{t.nav.about}</a><a href="#experience">{t.nav.experience}</a><a href="#projects">{t.nav.projects}</a></div><div><b>{rtl ? "تواصل" : "Connect"}</b><a href={links.email}>{t.contact.email}</a><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div><div><b>{rtl ? "المصادر" : "Resources"}</b><a href="/cv.pdf" download>{t.contact.cv}</a><a href="#contact">{t.nav.contact}</a><button type="button" onClick={switchLocale}>{rtl ? "English" : "العربية"}</button></div></div><span className="footer-copy">© 2026 Mohammed M.M. Shamaa · {t.footer.rights}</span><SocialLinks compact /><a href="#top" className="back-top">{t.footer.top}<Arrow size={15} /></a><div aria-hidden="true" className="footer-wordmark reveal">{name}</div></footer>
    <a href="#top" className="fixed-top" aria-label={t.footer.top}><ArrowUp size={19} /></a>
    <dialog ref={dialog} className="project-dialog" onClose={() => setDetail(null)}
      onClick={(event) => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.currentTarget.close(); } }}
      aria-labelledby="project-dialog-title">
      <button type="button" className="icon-button" aria-label={rtl ? "إغلاق" : "Close"} onClick={() => dialog.current?.close()}><X size={20} /></button>
      {selectedProject && <><span className="eyebrow">{selectedProject.category}</span><h2 id="project-dialog-title">{selectedProject.name}</h2><p>{selectedProject.desc}</p><p>{selectedProject.detail}</p><a className="button button-primary" href={selectedProject.url} target="_blank" rel="noopener noreferrer">{projectAction(selectedProject.url, detail ?? 0)}<ArrowUpRight size={17} /></a></>}
    </dialog>
    {mobileOpen && <button className="menu-backdrop" onClick={() => setMobileOpen(false)} aria-label={t.ui.close} />}
  </>;
}
