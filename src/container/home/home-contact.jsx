"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

function AnimatedLine({ text, offset }) {
  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((letter, index) => (
          <span className={styles.contactLetter} style={{ "--letter": offset + index }} key={index}>{letter}</span>
        ))}
      </span>
    </>
  );
}

const email = "contact@o.one.com";

export function HomeContact({ locale, labels }) {
  const { homeHeading: first, homeCopy: second } = labels;
  const section = useRef(null);

  useEffect(() => {
    const node = section.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.animate = "true";
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="contact" className={styles.contact} aria-label={labels.eyebrow}>
      <p>
        {locale === "fa" ? first : <AnimatedLine text={first} offset={0} />}<br />
        {locale === "fa" ? second : <AnimatedLine text={second} offset={first.length} />}<br />
        <a dir="ltr" href={`mailto:${email}`} className={styles.underline}>
          <AnimatedLine text={email} offset={first.length + second.length} />
        </a>
      </p>
    </section>
  );
}
