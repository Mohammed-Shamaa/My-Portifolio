"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export const portrait = "/images/mohammed-shamaa.jpg";

export function Intro({ name, role, skip }: { name: string; role: string; skip: string }) {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return;
    const finish = () => {
      root.removeAttribute("data-intro");
      try { sessionStorage.setItem("portfolio-intro", "seen"); } catch {}
      setFinished(true);
    };
    const handleKey = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    const timer = window.setTimeout(finish, matchMedia("(prefers-reduced-motion: reduce)").matches ? 450 : 3650);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchmove", finish, { passive: true });
    window.addEventListener("portfolio-skip-intro", finish);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
      window.removeEventListener("portfolio-skip-intro", finish);
    };
  }, []);

  if (finished) return null;
  return <div className="cinematic-intro">
    <div className="intro-glow" />
    <div className="intro-identity">
      <div className="intro-avatar">
        <Image src={portrait} alt="" fill sizes="112px" priority />
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="57" pathLength="100" /></svg>
      </div>
      <div className="intro-name" aria-label={name}>{name.split(" ").map((word, index) => <span key={index} aria-hidden="true"><b style={{ animationDelay: `${900 + index * 115}ms` }}>{word}</b></span>)}</div>
      <div className="intro-role">{role}</div>
    </div>
    <span className="intro-progress" />
    <button type="button" className="intro-skip button button-secondary" onClick={() => window.dispatchEvent(new Event("portfolio-skip-intro"))}>{skip}</button>
  </div>;
}
