import { PageFrame } from "./page-frame";
import styles from "./pages.module.css";

export function DesignNote({ note, label }) {
  const [title, ...paragraphs] = note;
  return (
    <article className={styles.note}>
      <div>
        <p>{label}</p>
        <h2>{title}</h2>
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </article>
  );
}

export function NotesPage({ locale, messages }) {
  return (
    <PageFrame locale={locale} messages={messages} section={messages.notes.section}>
      <section className={`${styles.archive} ${styles.notes}`} aria-labelledby="notes-title">
        <div className={styles.archiveTitle}>
          <h1 id="notes-title">{messages.notes.title}</h1>
          <p>{messages.notes.subtitle}</p>
        </div>
        <div className={styles.archiveGrid}>
          {messages.notesContent.map((note) => <DesignNote note={note} label={messages.notes.title} key={note[0]} />)}
        </div>
      </section>
    </PageFrame>
  );
}
