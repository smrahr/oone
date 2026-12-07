"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import geometry from "./prism-geometry.json";
import styles from "./home.module.css";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function ease(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

const colors = ["#afd1de", "#e6b9d8", "#f0d7bf", "#b3c8ed", "#c7ded1", "#e2c8eb", "#b5dbe2", "#ead9ce"];

export function Prism() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const region = section.current!;
    const scene = stage.current!;
    const surface = canvas.current!;
    const ctx = surface.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer = 0;
    let angle = 0;
    let visible = true;

    function schedule() {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      frame = 0;
      if (!ctx) return;
      const width = scene.clientWidth;
      const height = scene.clientHeight;
      if (!width || !height) return;
      const progress = motion.matches ? 0 : clamp(-region.getBoundingClientRect().top / Math.max(1, region.offsetHeight - height));
      const reveal = motion.matches ? 1 : ease(0.02, 0.52, progress);
      const release = ease(0.66, 1, progress);
      const opacity = 1 - ease(0.74, 1, progress);

      scene.style.setProperty("--reveal", String(reveal));
      scene.style.setProperty("--title-opacity", String(1 - ease(0.63, 0.91, progress)));
      scene.style.setProperty("--guide-opacity", String(1 - ease(0.02, 0.25, progress)));

      const dpr = Math.min(window.devicePixelRatio, 1.5);
      const pixelsWide = Math.round(width * dpr);
      const pixelsHigh = Math.round(height * dpr);
      if (surface.width !== pixelsWide || surface.height !== pixelsHigh) {
        surface.width = pixelsWide;
        surface.height = pixelsHigh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const target = motion.matches ? 0 : Math.sin(now / 3500) * 0.35 + pointer * 0.85;
      angle += (target - angle) * 0.065;
      const size = Math.min(width * 0.34, height * 0.255);
      const scale = size * (1 + (1 - reveal) ** 4 * 4);
      const cx = width / 2;
      const cy = height * (0.47 - reveal * 0.07);
      const points = geometry.vertices.map(([x, y, z]) => {
        const depth = z * Math.cos(angle) - x * Math.sin(angle);
        const perspective = 4 / (4 - depth);
        return {
          x: cx + (x * Math.cos(angle) + z * Math.sin(angle)) * scale * perspective,
          y: cy - y * scale * perspective,
          depth,
        };
      });

      const faces = geometry.faces.map((indices, index) => {
        const vertices = indices.map((i) => points[i]);
        const depth = vertices.reduce((sum, vertex) => sum + vertex.depth, 0) / vertices.length;
        return { vertices, depth, index };
      }).sort((a, b) => a.depth - b.depth);

      for (const { vertices, index, depth } of faces) {
        const spreadX = Math.cos(index * 2.4) * width * 0.22 * release;
        const spreadY = Math.sin(index * 2.4) * height * 0.27 * release;
        const gradient = ctx.createLinearGradient(cx - scale * 0.6, cy - scale * 0.8, cx + scale, cy + scale);
        gradient.addColorStop(0, "#ffffff");
        gradient.addColorStop(0.45, colors[index]);
        gradient.addColorStop(1, colors[(index + 3) % colors.length]);

        ctx.beginPath();
        vertices.forEach(({ x, y }, vertexIndex) => {
          if (vertexIndex === 0) ctx.moveTo(x + spreadX, y + spreadY);
          else ctx.lineTo(x + spreadX, y + spreadY);
        });
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.globalAlpha = opacity * (0.13 + (depth + 1) * 0.1);
        ctx.fill();
        ctx.globalAlpha = opacity * (0.08 + reveal * 0.23);
        ctx.strokeStyle = "#586a7b";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (!motion.matches) schedule();
    }

    function move(event: PointerEvent) {
      pointer = event.clientX / Math.max(1, scene.clientWidth) - 0.5;
      schedule();
    }
    function reset() {
      pointer = 0;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(region);
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", reset);
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={section} className={styles.hero} aria-labelledby="hero-title">
      <div ref={stage} className={styles.stage}>
        <Image className={styles.backdrop} src="/oone/hero.webp" alt="" fill sizes="100vw" preload unoptimized />
        <canvas ref={canvas} aria-hidden="true" />
        <h1 id="hero-title" className={styles.heroTitle}>
          <span>Multidisciplinary Thinking,</span>
          <span>One Integrated Vision.</span>
        </h1>
        <a className={styles.scrollGuide} href="#work">Scroll</a>
      </div>
    </section>
  );
}
