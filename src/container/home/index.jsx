import { HomeContact } from "./home-contact";
import { HomeFooter } from "./home-footer";
import { HomeHeader } from "./home-header";
import { Prism } from "./prism";
import { SelectedWorks } from "./selected-works";
import styles from "./home.module.css";

export default function Home({ locale, messages }) {
  return (
    <div className={styles.home} id="top">
      <a className={styles.skipLink} href="#main">
        {messages.home.skip}
      </a>
      <HomeHeader locale={locale} labels={messages.nav} />
      <main id="main">
        <Prism locale={locale} labels={messages.home} studioLabel={messages.nav.studio} />
        <SelectedWorks locale={locale} labels={messages.home} work={messages.work} projects={messages.projects} />
        <HomeContact locale={locale} labels={messages.contact} />
      </main>
      <HomeFooter locale={locale} labels={messages.footer} navigation={messages.nav} />
    </div>
  );
}
