import { notes } from "../home/content.json";
import { PageFrame } from "./page-frame";
import styles from "./pages.module.css";

export function DesignNote({ note }) {
  const [title, ...paragraphs] = note;
  return (
    <article className={styles.note}>
      <div>
        <p>Behind the O</p>
        <h2>{title}</h2>
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </article>
  );
}

export function NotesPage() {
  return (
    <PageFrame section="Insights">
      <section className={`${styles.archive} ${styles.notes}`} aria-labelledby="notes-title">
        <div className={styles.archiveTitle}>
          <h1 id="notes-title">Behind the O</h1>
          <p>Design values and approaches from the studio.</p>
        </div>
        <div className={styles.archiveGrid}>
          {notes.map((note) => <DesignNote note={note} key={note[0]} />)}
        </div>
      </section>
    </PageFrame>
  );
}
