"use client";

import { useRef } from "react";
import { EditorialLink } from "./button";
import styles from "./interface.module.css";

export function NotFoundState({
  title = "Something is missing.",
  description = <span lang="fa" dir="rtl">این صفحه در دسترس نیست. از زاویه‌ای دیگر نگاه کنید.</span>,
  backHref = "/",
  backLabel = "Back to O-One",
  className,
}) {
  const number = useRef(null);

  function moveEcho(event) {
    if (!number.current || event.pointerType === "touch") return;

    const { left, top, width, height } = number.current.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    const dx = (x - width / 2) / (width / 2);
    const dy = (y - height / 2) / (height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const style = number.current.style;

    style.setProperty("--pointer-x", `${x}px`);
    style.setProperty("--pointer-y", `${y}px`);
    style.setProperty("--echo-x", `${dx / length * 8}px`);
    style.setProperty("--echo-y", `${dy / length * 8}px`);
    style.setProperty("--echo-opacity", "1");
  }

  return (
    <section
      className={[styles.notFound, className].filter(Boolean).join(" ")}
      onPointerMove={moveEcho}
      onPointerLeave={() => number.current?.style.setProperty("--echo-opacity", "0")}
    >
      <div ref={number} className={styles.errorNumber} dir="ltr">
        <span className={styles.echo} aria-hidden="true">
          <span>404</span><span>404</span><span>404</span><span>404</span><span>404</span>
        </span>
        <span className={styles.errorCode}>404</span>
      </div>
      <h1 className={styles.errorTitle}>{title}</h1>
      <p className={styles.errorDescription}>{description}</p>
      <EditorialLink href={backHref}>{backLabel}</EditorialLink>
    </section>
  );
}
