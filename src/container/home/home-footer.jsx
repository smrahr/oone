import Image from "next/image";
import geometry from "./prism-geometry.json";
import styles from "./home.module.css";

function FooterPrism() {
  return (
    <svg
      className={styles.footerPrism}
      viewBox="-1.03 -1.1 2.06 2.2"
      aria-hidden="true"
    >
      {geometry.edges.map(([a, b]) => (
        <line
          key={a + "-" + b}
          x1={geometry.vertices[a][0]}
          y1={-geometry.vertices[a][1]}
          x2={geometry.vertices[b][0]}
          y2={-geometry.vertices[b][1]}
        />
      ))}
    </svg>
  );
}

export function HomeFooter() {
  return (
    <footer
      className={`${styles.footer} grid grid-rows-[1fr_auto] items-center bg-black pb-8 text-white`}
    >
      <div
        className={`${styles.footerMark} relative mx-auto w-full max-w-[1600px]`}
      >
        <Image
          className="h-auto w-full"
          src="/oone/footer-logo.svg"
          width={1920}
          height={720}
          alt="O·One — Omni One"
          unoptimized
        />
        <FooterPrism />
      </div>
      <div className={styles.footerLinks}>
        <div className="mt-6 flex flex-wrap justify-between gap-3.5 border-t border-[#787878] pt-5 text-sm text-[#c7c7c7]">
          <span>© 2026 O·One</span>
          <nav
            className="flex flex-wrap items-center gap-4 md:gap-8"
            aria-label="Social media"
          >
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
            >
              YouTube
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
