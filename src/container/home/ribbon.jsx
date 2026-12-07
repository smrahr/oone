"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

export function RibbonCopy() {
  return (
    <div className={styles.studioCopy} aria-hidden="true">
      <span className={styles.studioHeading} />
      <span /><span /><span /><span className={styles.studioShortLine} />
      <div className={styles.studioCopyGap} />
      <span /><span /><span className={styles.studioShortLine} />
    </div>
  );
}

export function Ribbon({ children, className, label }) {
  const track = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    const ribbon = track.current;
    function scrollAcross(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? ribbon.clientWidth : 1;
      ribbon.scrollLeft += event.deltaY * unit;
    }

    ribbon.addEventListener("wheel", scrollAcross, { passive: false });
    return () => ribbon.removeEventListener("wheel", scrollAcross);
  }, []);

  return (
    <div
      ref={track}
      dir="ltr"
      className={className}
      role="region"
      aria-label={label}
      tabIndex={0}
      onPointerDown={(event) => {
        if (event.pointerType === "touch" || event.button !== 0 || event.target.closest("a, button")) return;
        const ribbon = event.currentTarget;
        drag.current = { id: event.pointerId, x: event.clientX, scroll: ribbon.scrollLeft };
        ribbon.setPointerCapture(event.pointerId);
        ribbon.dataset.dragging = "true";
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (start?.id === event.pointerId) {
          event.currentTarget.scrollLeft = start.scroll + start.x - event.clientX;
        }
      }}
      onLostPointerCapture={(event) => {
        drag.current = null;
        delete event.currentTarget.dataset.dragging;
      }}
    >
      {children}
    </div>
  );
}
