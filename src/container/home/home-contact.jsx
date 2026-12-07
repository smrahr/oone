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

const first = "Got A Project In Mind?";
const second = "Let’s See It Through Our Vision.";
const email = "contact@o.one.com";

export function HomeContact() {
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
    <section ref={section} id="contact" className={styles.contact} aria-label="Contact O·One">
      <p>
        <AnimatedLine text={first} offset={0} /><br />
        <AnimatedLine text={second} offset={first.length} /><br />
        <a href={`mailto:${email}`} className={styles.underline}>
          <AnimatedLine text={email} offset={first.length + second.length} />
        </a>
      </p>
    </section>
  );
}
