"use client";

import Link from "next/link";
import { ProjectImage } from "./project-image";
import { order, projects } from "./content.json";
import styles from "./home.module.css";

export function SelectedWorks() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <h2 id="work-title">Selected Works</h2>
      {order.map((id) => (
        <Link
          className={styles.project}
          href={`/project/${id}`}
          key={id}
          aria-label={`Explore ${projects[id].title}`}
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const card = event.currentTarget;
            const { x, y, width, height } = card.firstElementChild.getBoundingClientRect();
            const horizontal = (event.clientX - x) / width;
            const vertical = Math.min(1, (event.clientY - y) / height);
            card.style.setProperty("--shine-x", `${horizontal * 100}%`);
            card.style.setProperty("--shine-y", `${vertical * 100}%`);
            card.style.setProperty("--tilt-x", `${(0.5 - vertical) * 12}deg`);
            card.style.setProperty("--tilt-y", `${(horizontal - 0.5) * 16}deg`);
          }}
        >
          <span className={styles.projectFace}>
            <ProjectImage id={id} sizes="(max-width: 600px) 82vw, 52vw" />
          </span>
          <div className={styles.projectCaption}>
            <h3 className={styles.underline}>{projects[id].title}</h3>
            <p>{projects[id].category}</p>
          </div>
        </Link>
      ))}
      <div className={styles.worksCta}>
        <p>Explore our work.<br />Different challenges. New perspectives.</p>
        <Link href="/work">All Works</Link>
      </div>
    </section>
  );
}
