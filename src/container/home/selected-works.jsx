import Image from "next/image";
import styles from "./home.module.css";

const projects = [
  {
    id: "office",
    title: "Mashhad Leather Office",
    category: "Architecture / Interior Design",
    width: 1088,
    height: 1280,
    alt: "White office interior with a black staircase and glass partitions",
  },
  {
    id: "showroom",
    title: "B2B Experience Showroom",
    category: "Architecture / Interior Design",
    width: 1088,
    height: 1056,
    alt: "Leather goods displayed against pale walls and dark shelving",
  },
  {
    id: "accessories",
    title: "ML Accessories",
    category: "Industrial Design / Fashion",
    width: 1600,
    height: 1248,
    alt: "Six sculptural leather accessories on a pale background",
  },
  {
    id: "headquarters",
    title: "ML headquarter",
    category: "Architecture / Interior Design",
    width: 1600,
    height: 889,
    alt: "Curved timber tables and green chairs in a shared workspace",
  },
];

export function SelectedWorks() {
  return (
    <section
      id="work"
      className={`${styles.work} flex flex-col items-start`}
      aria-labelledby="work-title"
    >
      <h2 id="work-title">Selected Works</h2>
      {projects.map(({ id, title, category, width, height, alt }) => (
        <article className={styles.project} key={id}>
          <Image
            className="h-auto w-full bg-[#ecebe8]"
            src={`/oone/${id}.webp`}
            width={width}
            height={height}
            alt={alt}
            sizes="(max-width: 760px) 85vw, 48vw"
          />
          <h3 className={styles.projectTitle}>{title}</h3>
          <p className={styles.projectCategory}>{category}</p>
        </article>
      ))}
    </section>
  );
}
