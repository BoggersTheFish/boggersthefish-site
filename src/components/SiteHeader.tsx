"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FishMark } from "./FishMark";
import { SunMoon, Menu, X } from "lucide-react";
import { navItems } from "@/content/nav";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  const toggleTheme = () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("bf-theme", dark ? "dark" : "light");
    } catch {
      /* Storage can be unavailable; the current session still works. */
    }
  };
  return (
    <header
      className="masthead"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="masthead-inner">
        <Link href="/" className="wordmark" aria-label="BoggersTheFish home">
          <FishMark />
          <span>BoggersTheFish</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className={`primary-nav ${open ? "is-open" : ""}`}
          id="main-navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                path.startsWith(item.href) ||
                (item.href === "/projects" && path.startsWith("/work/"))
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-controls">
          <button
            type="button"
            className="theme-switch"
            onClick={toggleTheme}
            aria-label="Switch colour theme"
            title="Switch light / dark"
          >
            <SunMoon size={19} strokeWidth={1.6} aria-hidden="true"/>
          </button>
          <button
            ref={menu}
            type="button"
            className="menu-switch"
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
            {open ? <X size={18} aria-hidden="true"/> : <Menu size={18} aria-hidden="true"/>}
          </button>
        </div>
      </div>
    </header>
  );
}
