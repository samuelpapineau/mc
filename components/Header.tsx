"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, nav } from "@/config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo__mark" aria-hidden="true"><img src="logo.png"></img></span>
          <h1 className="page_logo">{site.name}</h1>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" className={`nav ${open ? "nav--open" : ""}`} aria-label="Main">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`nav__link ${path === l.href ? "nav__link--active" : ""}`}
              aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
