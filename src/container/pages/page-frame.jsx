import Link from "next/link";
import { LanguageSwitch } from "@/i18n/language-switch";
import homeStyles from "../home/home.module.css";
import styles from "./pages.module.css";

export function PageFrame({ locale, messages, section, title, children }) {
  return (
    <div className={`${homeStyles.home} ${styles.page}`}>
      <header className={styles.pageHeader}>
        <Link href={`/${locale}`}>{messages.frame.back}</Link>
        <div className={styles.path}>
          <span>{section}</span><span aria-hidden="true">/</span><span>{title ?? messages.title}</span>
        </div>
        <div className={styles.pageActions}>
          <Link href={`/${locale}#work`}>{messages.frame.all}</Link>
          <LanguageSwitch locale={locale} label={messages.nav.switchLanguage} />
        </div>
      </header>
      <main className={styles.body}>{children}</main>
    </div>
  );
}

export function ClosePage({ locale, label, className }) {
  return (
    <Link href={`/${locale}`} className={`${styles.close} ${className ?? ""}`} aria-label={label}>
      <span aria-hidden="true" />
    </Link>
  );
}
