"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { paintPrism } from "./paint-prism";
import styles from "./home.module.css";

const photos = [1, 2, 3, 4];
const clamp = (value) => Math.min(1, Math.max(0, value));

function ease(start, end, value) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function Prism({ locale, labels, studioLabel }) {
  const section = useRef(null);
  const stage = useRef(null);
  const canvas = useRef(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const region = section.current;
    const scene = stage.current;
    const surface = canvas.current;
    const ctx = surface.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let slideshow = 0;
    let pointerX = 0;
    let pointerY = 0;
    let angle = 0;

    function request() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function syncSlideshow() {
      clearInterval(slideshow);
      if (reduced.matches || document.hidden || !visible) return;
      if (region.getBoundingClientRect().top < -scene.clientHeight) return;
      slideshow = setInterval(() => setSlide((value) => (value + 1) % photos.length), 6600);
    }

    function draw(now) {
      frame = 0;
      const width = scene.clientWidth;
      const height = scene.clientHeight;
      if (!width || !height) return;
      const progress = clamp(-region.getBoundingClientRect().top / Math.max(1, region.offsetHeight - height));
      const reveal = reduced.matches ? 0 : ease(0.05, 0.5, progress);
      const exit = reduced.matches ? 0 : ease(0.57, 0.81, progress);
      const fan = reduced.matches ? 0 : ease(0.81, 0.98, progress);
      scene.style.setProperty("--reveal", reveal);
      scene.style.setProperty("--title-opacity", 1 - ease(0.57, 0.74, progress));
      scene.style.setProperty("--fan", fan);
      scene.style.setProperty("--fan-opacity", Math.sin(fan * Math.PI * 0.85));
      scene.style.setProperty("--photo-x", `${reduced.matches ? 0 : pointerX * 9}deg`);
      scene.style.setProperty("--photo-y", `${reduced.matches ? 0 : -pointerY * 7}deg`);
      scene.dataset.prismVisible = progress > 0.12 && progress < 0.7 && !reduced.matches;

      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const bitmapWidth = Math.round(width * dpr);
        const bitmapHeight = Math.round(height * dpr);
        if (surface.width !== bitmapWidth || surface.height !== bitmapHeight) {
          surface.width = bitmapWidth;
          surface.height = bitmapHeight;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
        if (reveal > 0 && exit < 1) {
          const target = now * 0.00024 + pointerX * 1.25;
          angle += (target - angle) * 0.09;
          const size = Math.min(width * 0.3, height * 0.22);
          paintPrism(ctx, width / 2, height * 0.43, angle, size * (1 + 6 * (1 - reveal) ** 3) * (1 - exit), reveal * (1 - exit));
        }
      }

      if (reveal > 0 && exit < 1) request();
    }

    function move(event) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const { left, top, width, height } = scene.getBoundingClientRect();
      pointerX = clamp((event.clientX - left) / width) - 0.5;
      pointerY = clamp((event.clientY - top) / height) - 0.5;
      request();
    }

    function reset() {
      pointerX = pointerY = 0;
      request();
    }

    function updateVisibility() {
      syncSlideshow();
      request();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(region);
    const photoObserver = new IntersectionObserver(syncSlideshow);
    photoObserver.observe(region.querySelector("#prism-intro"));

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", updateVisibility);
    reduced.addEventListener("change", updateVisibility);
    updateVisibility();

    return () => {
      clearInterval(slideshow);
      cancelAnimationFrame(frame);
      observer.disconnect();
      photoObserver.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", updateVisibility);
      reduced.removeEventListener("change", updateVisibility);
    };
  }, []);

  return (
    <section ref={section} className={styles.hero} aria-labelledby="hero-title">
      <span id="prism-intro" className={styles.prismAnchor} aria-hidden="true" />
      <div ref={stage} className={styles.stage}>
        <div className={styles.photoPlane} aria-hidden="true">
          {photos.map((photo, index) => (
            <Image
              key={photo}
              src={`/oone/hero-${photo}.webp`}
              alt=""
              fill
              sizes="100vw"
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              data-active={index === slide}
            />
          ))}
        </div>
        <div className={styles.heroShade} aria-hidden="true" />
        <canvas ref={canvas} aria-hidden="true" />
        <svg className={styles.rays} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => (
            <path
              key={index}
              d="M50 50 H150"
              transform={`rotate(${index * 20}, 50, 50)`}
              pathLength="1"
            />
          ))}
        </svg>
        <h1 id="hero-title" className={styles.heroTitle}>
          {labels.headline.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <Link className={styles.prismLink} href={`/${locale}/studio`} aria-label={labels.prism}>
          <span>{studioLabel} {locale === "fa" ? "←" : "→"}</span>
        </Link>
        <a className={styles.scrollGuide} href="#prism-intro">{labels.scroll}</a>
        <div className={styles.progress} aria-hidden="true">
          {photos.map((photo, index) => <i key={photo} data-active={index === slide} />)}
        </div>
      </div>
    </section>
  );
}
