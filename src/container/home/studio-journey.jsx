"use client";

import { useEffect, useRef } from "react";
import { Ribbon, RibbonCopy } from "./ribbon";
import { paintPrism } from "./paint-prism";
import styles from "./home.module.css";

export function StudioJourney({ label }) {
  const canvas = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame = 0;

    function draw(now) {
      frame = 0;
      if (!context) return;

      const width = surface.clientWidth;
      const height = surface.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const bitmapWidth = Math.round(width * dpr);
      const bitmapHeight = Math.round(height * dpr);
      if (surface.width !== bitmapWidth || surface.height !== bitmapHeight) {
        surface.width = bitmapWidth;
        surface.height = bitmapHeight;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const elapsed = now - start;
      const progress = reduced.matches ? 1 : Math.min(1, elapsed / 850);
      const slide = (1 - progress) ** 3;
      const size = Math.min(height * 0.37, width * 0.27);
      const angle = reduced.matches ? 0.15 : 0.15 + Math.sin(elapsed / 2200) * 0.22;
      paintPrism(context, width * 0.008 + slide * width * 0.48, height * 0.475, angle, size * (1 - slide * 0.42), 1);

      if (!reduced.matches && (progress < 1 || !document.hidden)) request();
    }

    function request() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", request);
    document.addEventListener("visibilitychange", request);
    reduced.addEventListener("change", request);
    request();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", request);
      document.removeEventListener("visibilitychange", request);
      reduced.removeEventListener("change", request);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className={styles.studioPrism} aria-hidden="true" />
      <Ribbon className={styles.studioJourney} label={label}>
        <RibbonCopy />
        <div className={styles.studioVisual} aria-hidden="true" />
        <div className={`${styles.studioVisual} ${styles.studioPortrait}`} aria-hidden="true" />
        <RibbonCopy />
        <div className={styles.studioVisual} aria-hidden="true" />
      </Ribbon>
    </>
  );
}
