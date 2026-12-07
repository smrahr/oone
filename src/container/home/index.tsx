import { HomeContact } from "./home-contact";
import { HomeFooter } from "./home-footer";
import { HomeHeader } from "./home-header";
import { Prism } from "./prism";
import { SelectedWorks } from "./selected-works";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.home} id="top">
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <HomeHeader />
      <main id="main">
        <Prism />
        <SelectedWorks />
        <HomeContact />
      </main>
      <HomeFooter />
    </div>
  );
}
