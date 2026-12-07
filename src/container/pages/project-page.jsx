import Link from "next/link";
import { notes, order, projects } from "../home/content.json";
import { ProjectImage } from "../home/project-image";
import { Ribbon, RibbonCopy } from "../home/ribbon";
import homeStyles from "../home/home.module.css";
import { DesignNote } from "./notes-page";
import { ClosePage } from "./page-frame";
import styles from "./pages.module.css";

function ProjectPeek({ id, className }) {
  if (!id) return null;
  return (
    <div className={`${styles.peek} ${className}`} aria-hidden="true">
      <ProjectImage id={id} sizes="45vw" />
    </div>
  );
}

export function ProjectPage({ id }) {
  const { title } = projects[id];
  const index = order.indexOf(id);
  const previous = order[index - 1];
  const next = order[index + 1];
  const seed = Array.from(id).reduce((total, char) => Math.imul(total, 31) + char.charCodeAt(0), 0) >>> 0;
  const note = seed % notes.length;

  return (
    <main className={`${homeStyles.home} ${styles.projectPage}`}>
      <h1 className={homeStyles.srOnly}>{title}</h1>
      <ProjectPeek id={previous} className={styles.previousPeek} />
      <ProjectPeek id={next} className={styles.nextPeek} />
      <ClosePage className={styles.projectClose} />
      <Ribbon className={styles.projectTrack} label={`${title} project`}>
        <ProjectImage id={id} sizes="(max-width: 900px) 85vw, 65vw" className={styles.projectCover} />
        <RibbonCopy />
        <DesignNote note={notes[note]} />
        <div className={styles.projectPlaceholder} aria-hidden="true" />
        <div className={`${styles.projectPlaceholder} ${styles.projectPortrait}`} aria-hidden="true" />
        {seed % 2 === 1 && <DesignNote note={notes[(note + 2) % notes.length]} />}
        <RibbonCopy />
        <div className={styles.projectPlaceholder} aria-hidden="true" />
        <nav className={styles.projectLinks} aria-label="More projects">
          {previous && <Link href={`/project/${previous}`}>← {projects[previous].title}</Link>}
          <Link href="/work">All Works</Link>
          {next && <Link href={`/project/${next}`}>{projects[next].title} →</Link>}
        </nav>
      </Ribbon>
    </main>
  );
}
