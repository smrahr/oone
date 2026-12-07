import Link from "next/link";
import { order } from "../home/content.json";
import { ProjectImage } from "../home/project-image";
import { Ribbon, RibbonCopy } from "../home/ribbon";
import homeStyles from "../home/home.module.css";
import { DesignNote } from "./notes-page";
import { LanguageSwitch } from "@/i18n/language-switch";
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

export function ProjectPage({ id, locale, messages }) {
  const { notesContent: notes, projects, work } = messages;
  const { title, alt } = projects[id];
  const direction = locale === "fa" ? "rtl" : "ltr";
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
      <div className={styles.projectActions}>
        <LanguageSwitch locale={locale} label={messages.nav.switchLanguage} />
        <ClosePage locale={locale} label={messages.frame.close} />
      </div>
      <Ribbon className={styles.projectTrack} label={locale === "fa" ? `${work.project} ${title}` : `${title} project`}>
        <ProjectImage id={id} alt={alt} sizes="(max-width: 900px) 85vw, 65vw" className={styles.projectCover} />
        <RibbonCopy />
        <DesignNote note={notes[note]} label={messages.notes.title} />
        <div className={styles.projectPlaceholder} aria-hidden="true" />
        <div className={`${styles.projectPlaceholder} ${styles.projectPortrait}`} aria-hidden="true" />
        {seed % 2 === 1 && <DesignNote note={notes[(note + 2) % notes.length]} label={messages.notes.title} />}
        <RibbonCopy />
        <div className={styles.projectPlaceholder} aria-hidden="true" />
        <nav className={styles.projectLinks} dir={direction} aria-label={work.more}>
          {previous && <Link href={`/${locale}/project/${previous}`}>{locale === "fa" ? "→" : "←"} {projects[previous].title}</Link>}
          <Link href={`/${locale}/work`}>{work.title}</Link>
          {next && <Link href={`/${locale}/project/${next}`}>{projects[next].title} {locale === "fa" ? "←" : "→"}</Link>}
        </nav>
      </Ribbon>
    </main>
  );
}
