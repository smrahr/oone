import Link from "next/link";
import homeStyles from "../home/home.module.css";
import styles from "./pages.module.css";

export function PageFrame({ section, title, children }) {
  return (
    <div className={`${homeStyles.home} ${styles.page}`}>
      <header className={styles.pageHeader}>
        <Link href="/">← Back to home</Link>
        <div className={styles.path}>
          <span>{section}</span><span aria-hidden="true">/</span><span>{title ?? "O·One"}</span>
        </div>
        <Link href="/#work">All projects ↓</Link>
      </header>
      <main className={styles.body}>{children}</main>
    </div>
  );
}

export function ClosePage({ className }) {
  return (
    <Link href="/" className={`${styles.close} ${className ?? ""}`} aria-label="Close and return to home">
      <span aria-hidden="true" />
    </Link>
  );
}
