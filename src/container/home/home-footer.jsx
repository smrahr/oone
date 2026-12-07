"use client";

import Image from "next/image";
import { HomeNavigation } from "./home-header";
import geometry from "./prism-geometry.json";
import styles from "./home.module.css";

function FooterPrism() {
  return (
    <svg className={styles.footerPrism} viewBox="-1.03 -1 2.06 2" aria-hidden="true">
      {geometry.edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={geometry.vertices[a][0]}
          y1={-geometry.vertices[a][1]}
          x2={geometry.vertices[b][0]}
          y2={-geometry.vertices[b][1]}
        />
      ))}
    </svg>
  );
}

function FooterArtwork({ decorative = false }) {
  return (
    <>
      <Image
        src="/oone/footer-logo.svg"
        width={1920}
        height={720}
        sizes="100vw"
        alt={decorative ? "" : "O·One — Omni One"}
        unoptimized
      />
      <FooterPrism />
    </>
  );
}

export function HomeFooter({ locale, labels, navigation }) {
  return (
    <footer id="footer" className={styles.footer}>
      <div
        className={styles.footerMark}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const { left, top } = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--echo-x", `${event.clientX - left}px`);
          event.currentTarget.style.setProperty("--echo-y", `${event.clientY - top}px`);
        }}
      >
        <span className={styles.footerEcho} aria-hidden="true"><FooterArtwork decorative /></span>
        <span className={styles.footerArtwork}><FooterArtwork /></span>
      </div>
      <div className={styles.footerLinks}>
        <HomeNavigation locale={locale} labels={navigation} footer />
        <div className={styles.footerMeta}>
          <span>© 2026 O·One</span>
          <nav aria-label={labels.social}>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">Youtube</a>
          </nav>
          <a href="#top">{labels.top}</a>
        </div>
      </div>
    </footer>
  );
}
