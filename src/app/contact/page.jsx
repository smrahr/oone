import Link from "next/link";
import { PageFrame } from "@/container/pages/page-frame";
import styles from "@/container/pages/pages.module.css";

export const metadata = { title: "Contact — O·One" };

export default function ContactPage() {
  return (
    <PageFrame section="Contact">
      <section className={styles.contact} aria-labelledby="contact-title">
        <div>
          <p className={styles.eyebrow}>Contact O·One</p>
          <h1 id="contact-title">Got a project<br />in mind?</h1>
          <p>Let’s see it through our vision.</p>
          <a className={styles.mail} href="mailto:contact@o.one.com">
            contact@o.one.com <span aria-hidden="true">↗</span>
          </a>
          <nav className={styles.contactLinks} aria-label="Explore O·One">
            <Link href="/studio">Meet the studio <span aria-hidden="true">→</span></Link>
            <Link href="/work">Explore the work <span aria-hidden="true">→</span></Link>
          </nav>
        </div>
      </section>
    </PageFrame>
  );
}
