import Link from "next/link";
import { PageFrame } from "@/container/pages/page-frame";
import styles from "@/container/pages/pages.module.css";
import { getMessages, pageMetadata } from "@/i18n/messages";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata(locale, getMessages(locale).nav.contact, "/contact");
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const messages = getMessages(locale);
  const { contact, nav } = messages;
  const arrow = locale === "fa" ? "←" : "→";

  return (
    <PageFrame locale={locale} messages={messages} section={nav.contact}>
      <section className={styles.contact} aria-labelledby="contact-title">
        <div>
          <p className={styles.eyebrow}>{contact.eyebrow}</p>
          <h1 id="contact-title">{contact.heading[0]}<br />{contact.heading[1]}</h1>
          <p>{contact.copy}</p>
          <a className={styles.mail} dir="ltr" href="mailto:contact@o.one.com">
            contact@o.one.com <span aria-hidden="true">↗</span>
          </a>
          <nav className={styles.contactLinks} aria-label={nav.explore}>
            <Link href={`/${locale}/studio`}>{contact.studio} <span aria-hidden="true">{arrow}</span></Link>
            <Link href={`/${locale}/work`}>{contact.work} <span aria-hidden="true">{arrow}</span></Link>
          </nav>
        </div>
      </section>
    </PageFrame>
  );
}
