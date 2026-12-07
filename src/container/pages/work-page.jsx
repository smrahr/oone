import Link from "next/link";
import { order, projects } from "../home/content.json";
import { ProjectImage } from "../home/project-image";
import { PageFrame } from "./page-frame";
import styles from "./pages.module.css";

export const disciplines = {
  architecture: "Architecture & interiors",
  objects: "Objects & fashion",
};

const filters = [
  ["All projects", "/work", null],
  ...Object.entries(disciplines).map(([id, title]) => [title, `/portfolio/${id}`, id]),
];

export function WorkPage({ discipline = null }) {
  const title = discipline ? disciplines[discipline] : "All Works";
  return (
    <PageFrame section="Work" title={discipline ? title : undefined}>
      <section className={styles.archive} aria-labelledby="archive-title">
        <div className={styles.archiveTitle}>
          <h1 id="archive-title">{title}</h1>
          <p>Different challenges. New perspectives.</p>
        </div>
        <nav className={styles.filters} aria-label="Portfolios">
          {filters.map(([label, href, id]) => (
            <Link key={href} href={href} aria-current={id === discipline ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className={styles.archiveGrid}>
          {order.filter((id) => !discipline || projects[id].portfolio === discipline).map((id) => (
            <Link href={`/project/${id}`} key={id} className={styles.archiveCard}>
              <ProjectImage id={id} sizes="(max-width: 900px) 90vw, 44vw" />
              <h2>{projects[id].title} →</h2>
              <p>{projects[id].category}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
