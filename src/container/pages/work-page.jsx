import Link from "next/link";
import { order } from "../home/content.json";
import { ProjectImage } from "../home/project-image";
import { PageFrame } from "./page-frame";
import styles from "./pages.module.css";

export const disciplines = ["architecture", "objects"];

export function WorkPage({ locale, messages, discipline = null }) {
  const { nav, work, projects } = messages;
  const title = discipline ? work[discipline] : work.title;
  const filters = [
    [work.all, `/${locale}/work`, null],
    ...disciplines.map((id) => [work[id], `/${locale}/portfolio/${id}`, id]),
  ];
  return (
    <PageFrame locale={locale} messages={messages} section={nav.work} title={discipline ? title : undefined}>
      <section className={styles.archive} aria-labelledby="archive-title">
        <div className={styles.archiveTitle}>
          <h1 id="archive-title">{title}</h1>
          <p>{work.subtitle}</p>
        </div>
        <nav className={styles.filters} aria-label={work.filters}>
          {filters.map(([label, href, id]) => (
            <Link key={href} href={href} aria-current={id === discipline ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className={styles.archiveGrid}>
          {order.filter((id) => !discipline || projects[id].portfolio === discipline).map((id) => (
            <Link href={`/${locale}/project/${id}`} key={id} className={styles.archiveCard}>
              <ProjectImage id={id} alt={projects[id].alt} sizes="(max-width: 900px) 90vw, 44vw" />
              <h2>{projects[id].title} {locale === "fa" ? "←" : "→"}</h2>
              <p>{projects[id].category}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
