"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitch } from "@/i18n/language-switch";
import styles from "./home.module.css";

const destinations = { work: "work", studio: "studio", insights: "insights", contact: "contact" };

export function HomeNavigation({ locale, labels, footer = false, onNavigate, id = "primary-navigation" }) {
  const pathname = usePathname();

  return (
    <nav
      id={footer ? undefined : id}
      className={footer ? styles.footerNavigation : styles.primaryNavigation}
      aria-label={footer ? labels.explore : labels.main}
      onClick={onNavigate}
    >
      {Object.entries(destinations).map(([key, path]) => {
        const href = `/${locale}/${path}`;
        return <Link key={key} className={styles.underline} href={href} aria-current={pathname === href ? "page" : undefined}>{labels[key]}</Link>;
      })}
      <LanguageSwitch locale={locale} label={labels.switchLanguage} className={styles.underline} />
    </nav>
  );
}

export function HomeHeader({ locale, labels, studio = false }) {
  const navigationId = studio ? "studio-navigation" : "primary-navigation";
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (studio) return;

    const node = header.current;
    const work = document.getElementById("work");
    const footer = document.getElementById("footer");
    function updateTone() {
      const headerMiddle = node.offsetHeight / 2;
      const footerTop = footer.getBoundingClientRect().top;
      node.dataset.darkInk = work.getBoundingClientRect().top <= headerMiddle && footerTop > headerMiddle;

      const footerEntry = 1 - footerTop / window.innerHeight;
      const progress = Math.max(0, Math.min(1, (footerEntry - 0.02) / 0.43));
      node.style.setProperty("--header-opacity", 1 - progress * progress * (3 - 2 * progress));
      node.dataset.footerVisible = footerEntry >= 0.45;
    }

    updateTone();
    window.addEventListener("scroll", updateTone, { passive: true });
    window.addEventListener("resize", updateTone);
    return () => {
      window.removeEventListener("scroll", updateTone);
      window.removeEventListener("resize", updateTone);
    };
  }, [studio]);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggle.current?.focus();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header} ref={header} data-menu-open={menuOpen}>
      <Link href={studio ? `/${locale}` : "#top"} className={styles.brand} aria-label={labels.home} onClick={() => setMenuOpen(false)}>
        <Image src="/oone/brand.svg" width={242} height={102} alt="O·One — Omni One" unoptimized />
      </Link>
      <button
        ref={toggle}
        className={styles.menuToggle}
        type="button"
        aria-controls={navigationId}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? labels.close : labels.menu}
      </button>
      <HomeNavigation locale={locale} labels={labels} id={navigationId} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
